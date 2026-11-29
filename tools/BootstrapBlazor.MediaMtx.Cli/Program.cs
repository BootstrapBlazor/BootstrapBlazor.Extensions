// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using BootstrapBlazor.MediaMtx.Cli;
using System.Text.Json;
using System.Xml;

if (args.Contains("--help") || args.Contains("-h"))
{
    await Console.Out.WriteLineAsync("""
        bb-mediamtx install [--project <path>] [--rid <rid>] [--version <version>]
        bb-mediamtx prepare --directory <cache> --version <version> [--rid <rid>] [--offline]

        install configures automatic build/publish preparation and primes the cache.
        prepare verifies the cache and downloads missing tools without changing the project.
        Run in a directory containing one .csproj, or specify --project.
        --rid      win-x64, linux-x64, linux-arm64, linux-arm, osx-x64, osx-arm64.
                   Defaults to the current operating system and architecture.
        --version  install: a stable release or latest (default); prepare: a fixed release (required).
        """);
    return 0;
}

using var cancellation = new CancellationTokenSource();
cancellation.CancelAfter(TimeSpan.FromMinutes(5));
Console.CancelKeyPress += (_, e) =>
{
    e.Cancel = true;
    cancellation.Cancel();
};

try
{
    string? project = null;
    string? directory = null;
    string? rid = null;
    var version = "latest";
    var offline = false;
    var command = args.Length > 0 && args[0] is "install" or "prepare" ? args[0] : "install";
    var index = args.Length > 0 && args[0] == command ? 1 : 0;
    var suppliedOptions = new HashSet<string>(StringComparer.Ordinal);
    while (index < args.Length)
    {
        var option = args[index++];
        if (option is not ("--project" or "--directory" or "--rid" or "--version" or "--offline"))
        {
            throw new ArgumentException($"Unknown argument '{option}'. Run bb-mediamtx --help.");
        }
        if (!suppliedOptions.Add(option))
        {
            throw new ArgumentException($"Option '{option}' was supplied more than once.");
        }
        if (option == "--offline")
        {
            offline = true;
            continue;
        }
        if (index == args.Length || args[index].StartsWith("--", StringComparison.Ordinal))
        {
            throw new ArgumentException($"Option '{option}' requires a value.");
        }

        var value = args[index++];
        switch (option)
        {
            case "--project":
                project = value;
                break;
            case "--directory":
                directory = value;
                break;
            case "--rid":
                rid = value;
                break;
            case "--version":
                version = value;
                break;
        }
    }

    if (command == "prepare")
    {
        if (directory is null || project is not null || version == "latest")
        {
            throw new ArgumentException("prepare requires --directory and a fixed --version, and does not accept --project.");
        }
        await MediaMtxInstaller.PrepareAsync(directory, rid, version, offline, cancellation.Token);
    }
    else
    {
        if (directory is not null || offline)
        {
            throw new ArgumentException("install does not accept --directory or --offline.");
        }
        await MediaMtxInstaller.InstallAsync(project, rid, version, cancellation.Token);
    }
    return 0;
}
catch (OperationCanceledException)
{
    await Console.Error.WriteLineAsync("MediaMTX installation was canceled or timed out.");
    return 130;
}
catch (Exception exception) when (exception is ArgumentException or InvalidOperationException or
    IOException or UnauthorizedAccessException or HttpRequestException or JsonException or XmlException or NotSupportedException)
{
    await Console.Error.WriteLineAsync($"MediaMTX installation failed: {exception.Message}");
    return 1;
}
