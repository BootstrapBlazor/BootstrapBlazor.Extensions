// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using BootstrapBlazor.MediaMtx.Cli;
using System.Text.Json;

if (args.Contains("--help") || args.Contains("-h"))
{
    await Console.Out.WriteLineAsync("""
        bb-mediamtx [--rid <rid>] [--force]

        Copies missing MediaMTX 1.21.4 tools to mediamtx-tools/<rid> in the current directory.
        By default, existing files are not overwritten and complete output skips cache checks and downloads.
        The tool cache is stored under local application data in BootstrapBlazor/mediamtx.
        --rid      win-x64, linux-x64, linux-arm64, linux-arm, osx-x64, osx-arm64.
                   Defaults to the current operating system and architecture.
        --force    Verify/prepare the cache and overwrite the output executable and license.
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
    string? rid = null;
    var force = false;
    for (var index = 0; index < args.Length; index++)
    {
        switch (args[index])
        {
            case "--force" when !force:
                force = true;
                break;
            case "--rid" when rid is null:
                if (index + 1 == args.Length || args[index + 1].StartsWith("--", StringComparison.Ordinal))
                {
                    throw new ArgumentException("Option '--rid' requires a value.");
                }
                rid = args[++index];
                break;
            default:
                throw new ArgumentException("Usage: bb-mediamtx [--rid <rid>] [--force].");
        }
    }
    await MediaMtxInstaller.DeployAsync(rid, cancellation.Token, force);
    return 0;
}
catch (OperationCanceledException)
{
    await Console.Error.WriteLineAsync("MediaMTX deployment was canceled or timed out.");
    return 130;
}
catch (Exception exception) when (exception is ArgumentException or InvalidOperationException or
    IOException or UnauthorizedAccessException or HttpRequestException or JsonException or NotSupportedException)
{
    await Console.Error.WriteLineAsync($"MediaMTX deployment failed: {exception.Message}");
    return 1;
}
