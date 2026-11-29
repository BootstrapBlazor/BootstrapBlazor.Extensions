// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Formats.Tar;
using System.IO.Compression;
using System.Runtime.InteropServices;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using System.Xml.Linq;

namespace BootstrapBlazor.MediaMtx.Cli;

static class MediaMtxInstaller
{
    private const string Repository = "https://api.github.com/repos/bluenviron/mediamtx";
    private const string TargetsImport = "MediaMtx.targets";
    private static readonly Dictionary<string, string> _platforms = new(StringComparer.Ordinal)
    {
        ["win-x64"] = "windows_amd64.zip",
        ["linux-x64"] = "linux_amd64.tar.gz",
        ["linux-arm64"] = "linux_arm64.tar.gz",
        ["linux-arm"] = "linux_armv7.tar.gz",
        ["osx-x64"] = "darwin_amd64.tar.gz",
        ["osx-arm64"] = "darwin_arm64.tar.gz"
    };

    public static async Task InstallAsync(string? projectPath, string? rid, string version, CancellationToken cancellationToken)
    {
        var project = ResolveProject(projectPath);
        var projectText = await File.ReadAllTextAsync(project, cancellationToken);
        var projectXml = XDocument.Parse(projectText);
        if (projectXml.Root?.Name.LocalName != "Project")
        {
            throw new InvalidDataException($"'{project}' is not an MSBuild project.");
        }

        if (version == "latest")
        {
            using var client = CreateClient();
            using var releaseStream = await client.GetStreamAsync($"{Repository}/releases/latest", cancellationToken);
            using var release = await JsonDocument.ParseAsync(releaseStream, cancellationToken: cancellationToken);
            version = release.RootElement.GetProperty("tag_name").GetString()
                ?? throw new InvalidDataException("The GitHub release has no tag.");
        }
        version = NormalizeVersion(version);
        var configuredVersion = projectXml.Root.Elements().Where(element => element.Name.LocalName == "PropertyGroup")
            .SelectMany(element => element.Elements()).FirstOrDefault(element => element.Name.LocalName == "MediaMtxVersion");
        if (configuredVersion is not null && NormalizeVersion(configuredVersion.Value) != version)
        {
            throw new InvalidOperationException("The project already pins a different MediaMtxVersion. Update that property before installing this version.");
        }
        var directory = Path.Combine(Path.GetDirectoryName(project)!, "obj", "mediamtx");
        await PrepareAsync(directory, rid, version, offline: false, cancellationToken);
        await ConfigureProjectAsync(project, version, cancellationToken);
        await Console.Out.WriteLineAsync($"Automatic MediaMTX build/publish preparation configured. Project: {project}");
    }

    public static async Task PrepareAsync(string directory, string? rid, string version, bool offline, CancellationToken cancellationToken)
    {
        rid ??= GetCurrentRid();
        if (!_platforms.TryGetValue(rid, out var platform))
        {
            throw new ArgumentException($"Unsupported RID '{rid}'. Supported RIDs: {string.Join(", ", _platforms.Keys)}.");
        }
        var tag = NormalizeVersion(version);
        var toolRoot = Path.Combine(Path.GetFullPath(directory), tag);
        Directory.CreateDirectory(toolRoot);
        await using var cacheLock = await AcquireCacheLockAsync(Path.Combine(toolRoot, $"{rid}.lock"), cancellationToken);
        var toolDirectory = Path.Combine(toolRoot, rid);
        var executableName = rid == "win-x64" ? "mediamtx.exe" : "mediamtx";
        var executable = Path.Combine(toolDirectory, executableName);
        var license = Path.Combine(toolDirectory, "LICENSE.MediaMTX");
        var markerPath = Path.Combine(toolDirectory, "installation.json");
        var installed = File.Exists(markerPath)
            ? JsonSerializer.Deserialize<Installation>(await File.ReadAllTextAsync(markerPath, cancellationToken))
            : null;
        if (installed?.Version == tag &&
            File.Exists(executable) && File.Exists(license) &&
            await GetHashAsync(executable, cancellationToken) == installed.ExecutableSha256 &&
            await GetHashAsync(license, cancellationToken) == installed.LicenseSha256)
        {
            SetExecutablePermission(executable);
            await Console.Out.WriteLineAsync($"MediaMTX {tag} for {rid}: verified cached tools at {toolDirectory}");
            return;
        }

        if (offline)
        {
            throw new InvalidOperationException($"Verified MediaMTX {tag} tools for '{rid}' are unavailable in '{toolDirectory}' and downloads are disabled.");
        }
        using var client = CreateClient();
        using var releaseStream = await client.GetStreamAsync($"{Repository}/releases/tags/{tag}", cancellationToken);
        using var release = await JsonDocument.ParseAsync(releaseStream, cancellationToken: cancellationToken);
        if (release.RootElement.GetProperty("tag_name").GetString() != tag)
        {
            throw new InvalidDataException("The GitHub release does not match the requested version.");
        }
        var assetName = $"mediamtx_{tag}_{platform}";
        var assets = release.RootElement.GetProperty("assets");
        var asset = assets.EnumerateArray().FirstOrDefault(item => item.GetProperty("name").GetString() == assetName);
        if (asset.ValueKind == JsonValueKind.Undefined)
        {
            throw new InvalidDataException($"Release '{tag}' has no asset for '{rid}' ({assetName}).");
        }
        var digest = await GetAssetDigestAsync(client, assets, asset, assetName, cancellationToken);
        var staging = Path.Combine(toolRoot, $".install-{Guid.NewGuid():N}");
        Directory.CreateDirectory(staging);
        try
        {
            var archivePath = Path.Combine(staging, platform.EndsWith(".zip", StringComparison.Ordinal) ? "archive.zip" : "archive.tar.gz");
            await Console.Out.WriteLineAsync($"Downloading {assetName} from GitHub...");
            await using (var source = await client.GetStreamAsync(GetAssetUrl(asset), cancellationToken))
            await using (var destination = File.Create(archivePath))
            {
                await source.CopyToAsync(destination, cancellationToken);
            }
            if (await GetHashAsync(archivePath, cancellationToken) != digest)
            {
                throw new InvalidDataException($"SHA-256 verification failed for '{assetName}'. No tool files were installed.");
            }

            await ExtractToolsAsync(archivePath, staging, executableName, cancellationToken);
            var stagedExecutable = Path.Combine(staging, executableName);
            var stagedLicense = Path.Combine(staging, "LICENSE.MediaMTX");
            if (!File.Exists(stagedExecutable) || !File.Exists(stagedLicense))
            {
                throw new InvalidDataException($"'{assetName}' does not contain the executable and LICENSE.");
            }
            SetExecutablePermission(stagedExecutable);
            var installation = new Installation(tag, digest,
                await GetHashAsync(stagedExecutable, cancellationToken),
                await GetHashAsync(stagedLicense, cancellationToken));
            Directory.CreateDirectory(toolDirectory);
            File.Move(stagedExecutable, executable, overwrite: true);
            File.Move(stagedLicense, license, overwrite: true);
            var stagedMarker = Path.Combine(staging, "installation.json");
            await File.WriteAllTextAsync(stagedMarker, JsonSerializer.Serialize(installation, new JsonSerializerOptions { WriteIndented = true }), cancellationToken);
            File.Move(stagedMarker, markerPath, overwrite: true);
            await Console.Out.WriteLineAsync($"Prepared MediaMTX {tag} for {rid}.");
            await Console.Out.WriteLineAsync($"Tools: {toolDirectory}");
        }
        finally
        {
            Directory.Delete(staging, recursive: true);
        }
    }

    private static HttpClient CreateClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromMinutes(5) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("BootstrapBlazor.MediaMtx.Cli/11.0");
        return client;
    }

    private static async Task<FileStream> AcquireCacheLockAsync(string path, CancellationToken cancellationToken)
    {
        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            try
            {
                return new FileStream(path, FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None);
            }
            catch (IOException exception) when ((exception.HResult & 0xffff) is 11 or 32 or 33)
            {
                await Task.Delay(100, cancellationToken);
            }
        }
    }

    private static string ResolveProject(string? path)
    {
        path = Path.GetFullPath(path ?? Directory.GetCurrentDirectory());
        if (File.Exists(path) && Path.GetExtension(path).Equals(".csproj", StringComparison.OrdinalIgnoreCase))
        {
            return path;
        }
        if (!Directory.Exists(path))
        {
            throw new ArgumentException($"Project or directory '{path}' does not exist.");
        }
        var projects = Directory.GetFiles(path, "*.csproj");
        return projects.Length switch
        {
            1 => projects[0],
            0 => throw new ArgumentException($"No .csproj was found in '{path}'. Specify --project."),
            _ => throw new ArgumentException($"Multiple projects were found in '{path}'. Specify --project.")
        };
    }

    private static string GetCurrentRid()
    {
        var os = OperatingSystem.IsWindows() ? "win" : OperatingSystem.IsLinux() ? "linux" : OperatingSystem.IsMacOS() ? "osx" : "unsupported";
        return $"{os}-{RuntimeInformation.OSArchitecture.ToString().ToLowerInvariant()}";
    }

    private static string NormalizeVersion(string version)
    {
        if (!Regex.IsMatch(version, @"^v?\d+\.\d+\.\d+$", RegexOptions.CultureInvariant))
        {
            throw new ArgumentException($"Invalid release version '{version}'. Use latest or a stable version such as 1.21.4.");
        }
        return version.StartsWith('v') ? version : $"v{version}";
    }

    private static Uri GetAssetUrl(JsonElement asset)
    {
        var url = asset.GetProperty("browser_download_url").GetString();
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri) || uri.Scheme != Uri.UriSchemeHttps ||
            uri.Host != "github.com" || !uri.AbsolutePath.StartsWith("/bluenviron/mediamtx/releases/download/", StringComparison.Ordinal))
        {
            throw new InvalidDataException("The release asset is not a MediaMTX GitHub download.");
        }
        return uri;
    }

    private static async Task<string> GetAssetDigestAsync(HttpClient client, JsonElement assets, JsonElement asset, string assetName, CancellationToken cancellationToken)
    {
        if (asset.TryGetProperty("digest", out var digest) && digest.GetString() is { } value &&
            value.StartsWith("sha256:", StringComparison.Ordinal))
        {
            return ValidateHash(value[7..]);
        }

        var checksumAsset = assets.EnumerateArray().FirstOrDefault(item => item.GetProperty("name").GetString() == "checksums.sha256");
        if (checksumAsset.ValueKind == JsonValueKind.Undefined)
        {
            throw new InvalidDataException($"No SHA-256 checksum is available for '{assetName}'.");
        }
        var checksums = await client.GetStringAsync(GetAssetUrl(checksumAsset), cancellationToken);
        foreach (var line in checksums.Split('\n'))
        {
            var parts = line.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
            if (parts.Length == 2 && parts[1].TrimStart('*') == assetName)
            {
                return ValidateHash(parts[0]);
            }
        }
        throw new InvalidDataException($"No SHA-256 checksum was found for '{assetName}'.");
    }

    private static string ValidateHash(string value)
    {
        if (!Regex.IsMatch(value, "^[0-9a-fA-F]{64}$", RegexOptions.CultureInvariant))
        {
            throw new InvalidDataException("The release SHA-256 checksum is invalid.");
        }
        return value.ToLowerInvariant();
    }

    private static async Task<string> GetHashAsync(string path, CancellationToken cancellationToken)
    {
        await using var stream = File.OpenRead(path);
        return Convert.ToHexString(await SHA256.HashDataAsync(stream, cancellationToken)).ToLowerInvariant();
    }

    private static async Task ExtractToolsAsync(string archivePath, string directory, string executableName, CancellationToken cancellationToken)
    {
        if (archivePath.EndsWith(".zip", StringComparison.Ordinal))
        {
            using var archive = ZipFile.OpenRead(archivePath);
            foreach (var name in new[] { executableName, "LICENSE" })
            {
                var entry = archive.GetEntry(name);
                if (entry is null)
                {
                    continue;
                }
                await using var source = entry.Open();
                await using var destination = File.Create(Path.Combine(directory, name == "LICENSE" ? "LICENSE.MediaMTX" : name));
                await source.CopyToAsync(destination, cancellationToken);
            }
            return;
        }

        await using var file = File.OpenRead(archivePath);
        await using var gzip = new GZipStream(file, CompressionMode.Decompress);
        using var reader = new TarReader(gzip);
        while (await reader.GetNextEntryAsync(cancellationToken: cancellationToken) is { } entry)
        {
            var name = entry.Name.StartsWith("./", StringComparison.Ordinal) ? entry.Name[2..] : entry.Name;
            if (name != executableName && name != "LICENSE")
            {
                continue;
            }
            if (entry.EntryType is not (TarEntryType.RegularFile or TarEntryType.V7RegularFile) || entry.DataStream is null)
            {
                throw new InvalidDataException($"Archive entry '{entry.Name}' is not a regular file.");
            }
            await using var destination = File.Create(Path.Combine(directory, name == "LICENSE" ? "LICENSE.MediaMTX" : name));
            await entry.DataStream.CopyToAsync(destination, cancellationToken);
        }
    }

    private static void SetExecutablePermission(string executable)
    {
        if (!OperatingSystem.IsWindows())
        {
            File.SetUnixFileMode(executable, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
                UnixFileMode.GroupRead | UnixFileMode.GroupExecute | UnixFileMode.OtherRead | UnixFileMode.OtherExecute);
        }
    }

    private static async Task ConfigureProjectAsync(string project, string version, CancellationToken cancellationToken)
    {
        string projectText;
        Encoding encoding;
        using (var projectReader = new StreamReader(project, new UTF8Encoding(false), detectEncodingFromByteOrderMarks: true))
        {
            projectText = await projectReader.ReadToEndAsync(cancellationToken);
            encoding = projectReader.CurrentEncoding;
        }
        var projectXml = XDocument.Parse(projectText);
        var closingTag = projectText.LastIndexOf("</Project>", StringComparison.Ordinal);
        if (projectXml.Root?.Name.LocalName != "Project" || closingTag < 0)
        {
            throw new InvalidDataException("The project root or closing tag could not be located.");
        }

        var projectDirectory = Path.GetDirectoryName(project)!;
        var targetsPath = Path.Combine(projectDirectory, TargetsImport);
        await using var resource = typeof(MediaMtxInstaller).Assembly.GetManifestResourceStream("BootstrapBlazor.MediaMtx.Cli.MediaMtx.targets")
            ?? throw new InvalidOperationException("The CLI build/publish targets resource is missing.");
        using var reader = new StreamReader(resource);
        var targets = await reader.ReadToEndAsync(cancellationToken);
        if (File.Exists(targetsPath))
        {
            var existing = await File.ReadAllTextAsync(targetsPath, cancellationToken);
            if (!existing.Contains("<!-- Generated by bb-mediamtx. -->", StringComparison.Ordinal))
            {
                throw new InvalidOperationException($"'{targetsPath}' is not managed by bb-mediamtx; it was not overwritten.");
            }
            if (existing != targets)
            {
                await File.WriteAllTextAsync(targetsPath, targets, cancellationToken);
            }
        }
        else
        {
            await File.WriteAllTextAsync(targetsPath, targets, cancellationToken);
        }
        var manifestDirectory = Path.Combine(projectDirectory, ".config");
        Directory.CreateDirectory(manifestDirectory);
        var manifestPath = Path.Combine(manifestDirectory, "dotnet-tools.json");
        var manifest = File.Exists(manifestPath)
            ? JsonNode.Parse(await File.ReadAllTextAsync(manifestPath, cancellationToken)) as JsonObject
                ?? throw new InvalidDataException("The local tool manifest must be a JSON object.")
            : new JsonObject { ["version"] = 1, ["isRoot"] = false, ["tools"] = new JsonObject() };
        if (manifest["tools"] is not JsonObject tools)
        {
            throw new InvalidDataException("The local tool manifest must contain a tools object.");
        }
        var cliVersion = typeof(MediaMtxInstaller).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion
            ?? throw new InvalidOperationException("The CLI informational version is missing.");
        tools["bootstrapblazor.mediamtx.cli"] = new JsonObject
        {
            ["version"] = cliVersion.Split('+')[0],
            ["commands"] = new JsonArray("bb-mediamtx")
        };
        var manifestText = manifest.ToJsonString(new JsonSerializerOptions { WriteIndented = true });
        if (!File.Exists(manifestPath) || await File.ReadAllTextAsync(manifestPath, cancellationToken) != manifestText)
        {
            await File.WriteAllTextAsync(manifestPath, manifestText, cancellationToken);
        }

        var hasImport = projectXml.Root!.Elements().Any(element => element.Name.LocalName == "Import" &&
            element.Attribute("Project")?.Value.Replace('/', '\\') == TargetsImport);
        var hasVersion = projectXml.Root.Elements().Where(element => element.Name.LocalName == "PropertyGroup")
            .SelectMany(element => element.Elements()).Any(element => element.Name.LocalName == "MediaMtxVersion");
        var legacyImport = projectXml.Root.Elements().Any(element => element.Name.LocalName == "Import" &&
            element.Attribute("Project")?.Value.Replace('/', '\\') == "mediamtx-tools\\MediaMtx.targets");
        var newline = projectText.Contains("\r\n", StringComparison.Ordinal) ? "\r\n" : "\n";
        if (legacyImport)
        {
            projectText = Regex.Replace(projectText, """(?<=Project=["'])mediamtx-tools[\\/]MediaMtx\.targets(?=["'])""", TargetsImport);
        }
        var additions = hasVersion ? "" : $"  <PropertyGroup>{newline}    <MediaMtxVersion>{version[1..]}</MediaMtxVersion>{newline}  </PropertyGroup>{newline}{newline}";
        if (!hasImport && !legacyImport)
        {
            additions += $"  <Import Project=\"{TargetsImport}\" />{newline}{newline}";
        }
        var updated = projectText.Insert(projectText.LastIndexOf("</Project>", StringComparison.Ordinal), additions);
        if (updated != await File.ReadAllTextAsync(project, cancellationToken))
        {
            await File.WriteAllTextAsync(project, updated, encoding, cancellationToken);
        }
    }

    private sealed record Installation(string Version, string ArchiveSha256, string ExecutableSha256, string LicenseSha256);
}
