// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Diagnostics;
using System.Formats.Tar;
using System.IO.Compression;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace BootstrapBlazor.MediaMtx.Cli;

static partial class MediaMtxInstaller
{
    public const string DefaultVersion = "v1.22.0";

    private static (string Repository, Uri DownloadBase) GetSource(string source) => source switch
    {
        "github.com" => ("https://api.github.com/repos/bluenviron/mediamtx",
            new Uri("https://github.com/bluenviron/mediamtx/releases/download/")),
        "gitcode.com" => ("https://api.gitcode.com/api/v5/repos/LongbowEnterprise/mediamtx",
            new Uri("https://gitcode.com/LongbowEnterprise/mediamtx/releases/download/")),
        "gitee.com" => ("https://gitee.com/api/v5/repos/LongbowEnterprise/mediamtx",
            new Uri("https://gitee.com/LongbowEnterprise/mediamtx/releases/download/")),
        _ => throw new ArgumentException($"Unsupported source '{source}'. Supported sources: github.com, gitcode.com, gitee.com.")
    };

    private static readonly JsonSerializerOptions _jsonOptions = new()
    {
        WriteIndented = true
    };
    private static readonly Dictionary<string, string> _platforms = new(StringComparer.Ordinal)
    {
        ["win-x64"] = "windows_amd64.zip",
        ["linux-x64"] = "linux_amd64.tar.gz",
        ["linux-arm64"] = "linux_arm64.tar.gz",
        ["linux-arm"] = "linux_armv7.tar.gz",
        ["osx-x64"] = "darwin_amd64.tar.gz",
        ["osx-arm64"] = "darwin_arm64.tar.gz"
    };

    public static string NormalizeVersion(string value)
    {
        var version = value.Trim();
        if (!version.StartsWith('v'))
        {
            version = "v" + version;
        }
        if (!VersionRegex().IsMatch(version))
        {
            throw new ArgumentException($"Invalid version '{value}'. Expected a MediaMTX release tag such as v1.22.0.");
        }
        return version;
    }

    public static async Task DownloadAllAsync(string source, string tag, string? output, bool copy, bool force, CancellationToken cancellationToken)
    {
        foreach (var rid in _platforms.Keys)
        {
            try
            {
                await DeployAsync(source, tag, rid, null, download: true, copy: false, force: false, skipExistingOutput: false, cancellationToken);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception exception)
            {
                await Console.Out.WriteLineAsync($"[MediaMTX] Warning - deployment failed for {rid}: {exception.Message}", cancellationToken);
            }
        }

        if (copy)
        {
            await DeployAsync(source, tag, null, output, download: false, copy: true, force, skipExistingOutput: false, cancellationToken);
        }
    }

    public static async Task DeployAsync(string source, string tag, string? rid, string? output, bool download, bool copy,
        bool force, bool skipExistingOutput, CancellationToken cancellationToken)
    {
        var (repository, downloadBase) = GetSource(source);
        rid ??= GetCurrentRid();
        if (!_platforms.TryGetValue(rid, out var platform))
        {
            throw new ArgumentException($"Unsupported RID '{rid}'. Supported RIDs: {string.Join(", ", _platforms.Keys)}.");
        }
        var outputDirectory = copy
            ? Path.Combine(Path.GetFullPath(output ?? Directory.GetCurrentDirectory()), "mediamtx-tools", rid)
            : string.Empty;
        var executableName = rid == "win-x64" ? "mediamtx.exe" : "mediamtx";
        if (copy && skipExistingOutput && !force && File.Exists(Path.Combine(outputDirectory, executableName)) &&
            File.Exists(Path.Combine(outputDirectory, "LICENSE.MediaMTX")))
        {
            await Console.Out.WriteLineAsync($"MediaMTX tools already exist at {outputDirectory}; skipping deployment.", cancellationToken);
            return;
        }

        tag = NormalizeVersion(tag);
        var cache = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "BootstrapBlazor", "mediamtx");
        var toolRoot = Path.Combine(Path.GetFullPath(cache), tag);
        Directory.CreateDirectory(toolRoot);
        await using var cacheLock = await AcquireCacheLockAsync(Path.Combine(toolRoot, $"{rid}.lock"), cancellationToken);
        var toolDirectory = Path.Combine(toolRoot, rid);
        var executable = Path.Combine(toolDirectory, executableName);
        var license = Path.Combine(toolDirectory, "LICENSE.MediaMTX");
        var markerPath = Path.Combine(toolDirectory, "installation.json");
        var installed = await ReadInstallationAsync(markerPath, cancellationToken);
        if (installed?.Version == tag &&
            File.Exists(executable) && File.Exists(license) &&
            await GetHashAsync(executable, cancellationToken) == installed.ExecutableSha256 &&
            await GetHashAsync(license, cancellationToken) == installed.LicenseSha256)
        {
            SetExecutablePermission(executable);
            await Console.Out.WriteLineAsync($"MediaMTX {tag} for {rid}: verified cached tools at {toolDirectory}", cancellationToken);
            if (copy)
            {
                await CopyToolsAsync(toolDirectory, rid, outputDirectory, force, cancellationToken);
            }
            return;
        }

        if (!download)
        {
            throw new InvalidDataException($"MediaMTX cache for {rid} is missing or invalid at {toolDirectory}. Run dotnet bb-mediamtx --download first.");
        }

        using var client = CreateClient();
        using var releaseStream = await client.GetStreamAsync($"{repository}/releases/tags/{tag}", cancellationToken);
        using var release = await JsonDocument.ParseAsync(releaseStream, cancellationToken: cancellationToken);
        if (release.RootElement.GetProperty("tag_name").GetString() != tag)
        {
            throw new InvalidDataException($"The {source} release does not match the requested version.");
        }
        var assetName = $"mediamtx_{tag}_{platform}";
        var assets = release.RootElement.GetProperty("assets");
        var asset = assets.EnumerateArray().FirstOrDefault(item => item.GetProperty("name").GetString() == assetName);
        if (asset.ValueKind == JsonValueKind.Undefined)
        {
            throw new InvalidDataException($"Release '{tag}' on {source} has no asset for '{rid}' ({assetName}).");
        }
        var digest = await GetAssetDigestAsync(client, assets, asset, assetName, downloadBase, cancellationToken);
        var staging = Path.Combine(toolRoot, $".install-{Guid.NewGuid():N}");
        Directory.CreateDirectory(staging);
        try
        {
            var archivePath = Path.Combine(staging, platform.EndsWith(".zip", StringComparison.Ordinal) ? "archive.zip" : "archive.tar.gz");
            var assetUrl = GetAssetUrl(asset, downloadBase);
            await Console.Out.WriteLineAsync($"Downloading {assetName} from {assetUrl}", cancellationToken);
            await DownloadAsync(client, assetUrl, archivePath, cancellationToken);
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
            await File.WriteAllTextAsync(stagedMarker, JsonSerializer.Serialize(installation, _jsonOptions), cancellationToken);
            File.Move(stagedMarker, markerPath, overwrite: true);
            await Console.Out.WriteLineAsync($"Prepared MediaMTX {tag} for {rid}.", cancellationToken);
            await Console.Out.WriteLineAsync($"Tools: {toolDirectory}", cancellationToken);
            if (copy)
            {
                await CopyToolsAsync(toolDirectory, rid, outputDirectory, force, cancellationToken);
            }
        }
        finally
        {
            Directory.Delete(staging, recursive: true);
        }
    }

    private static async Task<Installation?> ReadInstallationAsync(string markerPath, CancellationToken cancellationToken)
    {
        if (!File.Exists(markerPath))
        {
            return null;
        }
        try
        {
            return JsonSerializer.Deserialize<Installation>(await File.ReadAllTextAsync(markerPath, cancellationToken));
        }
        catch (JsonException exception)
        {
            await Console.Error.WriteLineAsync($"Invalid MediaMTX cache record '{markerPath}': {exception.Message}.", cancellationToken);
            return null;
        }
    }

    private static HttpClient CreateClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromMinutes(5) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("BootstrapBlazor.MediaMtx.Cli/11.0");
        return client;
    }

    private static async Task DownloadAsync(HttpClient client, Uri uri, string archivePath, CancellationToken cancellationToken)
    {
        using var response = await client.GetAsync(uri, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        response.EnsureSuccessStatusCode();
        var total = response.Content.Headers.ContentLength;
        await using var source = await response.Content.ReadAsStreamAsync(cancellationToken);
        await using var destination = File.Create(archivePath);
        var buffer = new byte[81920];
        long downloaded = 0;
        var lastPercent = -5;
        var timer = Stopwatch.StartNew();
        while (await source.ReadAsync(buffer, cancellationToken) is var count && count > 0)
        {
            await destination.WriteAsync(buffer.AsMemory(0, count), cancellationToken);
            downloaded += count;
            if (total is > 0)
            {
                var percent = (int)Math.Min(100, downloaded * 100.0 / total.Value);
                if (percent >= lastPercent + 5)
                {
                    await Console.Out.WriteLineAsync($"Downloaded {downloaded} / {total} bytes ({percent}%).", cancellationToken);
                    lastPercent = percent;
                }
            }
            else if (timer.Elapsed >= TimeSpan.FromSeconds(1))
            {
                await Console.Out.WriteLineAsync($"Downloaded {downloaded} bytes.", cancellationToken);
                timer.Restart();
            }
        }
        await Console.Out.WriteLineAsync($"Download complete: {downloaded} bytes.", cancellationToken);
    }

    private static async Task CopyToolsAsync(string toolDirectory, string rid, string destinationDirectory, bool force, CancellationToken cancellationToken)
    {
        Directory.CreateDirectory(destinationDirectory);
        var executableName = rid == "win-x64" ? "mediamtx.exe" : "mediamtx";
        foreach (var name in new[] { executableName, "LICENSE.MediaMTX" })
        {
            var destination = Path.Combine(destinationDirectory, name);
            if (!force && File.Exists(destination))
            {
                continue;
            }
            var source = Path.Combine(toolDirectory, name);
            var temporary = Path.Combine(destinationDirectory, $".copy-{Guid.NewGuid():N}");
            try
            {
                await using (var sourceStream = File.OpenRead(source))
                await using (var destinationStream = File.Create(temporary))
                {
                    await sourceStream.CopyToAsync(destinationStream, cancellationToken);
                }
                File.Move(temporary, destination, overwrite: force);
                if (name == executableName)
                {
                    SetExecutablePermission(destination);
                }
            }
            finally
            {
                File.Delete(temporary);
            }
        }
        await Console.Out.WriteLineAsync($"MediaMTX tools copied to {destinationDirectory}", cancellationToken);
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

    private static string GetCurrentRid()
    {
        var os = OperatingSystem.IsWindows() ? "win" : OperatingSystem.IsLinux() ? "linux" : OperatingSystem.IsMacOS() ? "osx" : "unsupported";
        return $"{os}-{RuntimeInformation.OSArchitecture.ToString().ToLowerInvariant()}";
    }

    private static Uri GetAssetUrl(JsonElement asset, Uri downloadBase)
    {
        var url = asset.GetProperty("browser_download_url").GetString();
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri) || uri.Scheme != Uri.UriSchemeHttps ||
            uri.Host != downloadBase.Host || !uri.AbsolutePath.StartsWith(downloadBase.AbsolutePath, StringComparison.Ordinal))
        {
            throw new InvalidDataException($"The release asset is not a MediaMTX download from {downloadBase.Host}.");
        }
        return uri;
    }

    private static async Task<string> GetAssetDigestAsync(HttpClient client, JsonElement assets, JsonElement asset, string assetName,
        Uri downloadBase, CancellationToken cancellationToken)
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
        var checksums = await client.GetStringAsync(GetAssetUrl(checksumAsset, downloadBase), cancellationToken);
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
        if (!Sha256Regex().IsMatch(value))
        {
            throw new InvalidDataException("The release SHA-256 checksum is invalid.");
        }
        return value.ToLowerInvariant();
    }

    [GeneratedRegex("^[0-9a-fA-F]{64}$", RegexOptions.CultureInvariant)]
    private static partial Regex Sha256Regex();

    [GeneratedRegex("^v\\d+\\.\\d+\\.\\d+(-[0-9A-Za-z.-]+)?$", RegexOptions.CultureInvariant)]
    private static partial Regex VersionRegex();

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

    private sealed record Installation(string Version, string ArchiveSha256, string ExecutableSha256, string LicenseSha256);
}
