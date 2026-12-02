// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using BootstrapBlazor.MediaMtx.Cli;

if (args.Contains("--help") || args.Contains("-h"))
{
    await Console.Out.WriteLineAsync("""
        bb-mediamtx [--download] [--copy] [--rid <rid>] [--output <directory>] [--force]

        Without an action, copies missing tools from the verified cache to the output directory.
        The tool cache is stored under local application data in BootstrapBlazor/mediamtx.
        --download Prepare and verify the cache for the selected RID.
        --copy     Copy from a verified cache to mediamtx-tools/<rid> in the output directory.
                   Missing or invalid cache fails without downloading. Can be combined with --download.
        --rid      win-x64, linux-x64, linux-arm64, linux-arm, osx-x64, osx-arm64.
                   Defaults to the current platform; an empty value also selects it.
                   With --download, all prepares every platform; --copy then copies the current platform.
        --output   Base directory for copied tools; defaults to the current working directory.
        --force    Overwrite the output executable and license; does not force a download.
        Failures are reported as warnings and do not produce a nonzero exit code.
        """);
    return;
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
    string? output = null;
    var ridSpecified = false;
    var force = false;
    var download = false;
    var copy = false;
    for (var index = 0; index < args.Length; index++)
    {
        switch (args[index])
        {
            case "--force" when !force:
                force = true;
                break;
            case "--download" when !download:
                download = true;
                break;
            case "--copy" when !copy:
                copy = true;
                break;
            case "--rid" when !ridSpecified:
                if (index + 1 == args.Length || args[index + 1].StartsWith("--", StringComparison.Ordinal))
                {
                    throw new ArgumentException("Option '--rid' requires a value.");
                }
                ridSpecified = true;
                var ridArgument = args[++index].Trim();
                rid = ridArgument.Length == 0 ? null : ridArgument;
                break;
            case "--output" when output is null:
                if (index + 1 == args.Length || args[index + 1].StartsWith("--", StringComparison.Ordinal) ||
                    string.IsNullOrWhiteSpace(args[index + 1]))
                {
                    throw new ArgumentException("Option '--output' requires a directory.");
                }
                output = args[++index];
                break;
            default:
                throw new ArgumentException("Usage: bb-mediamtx [--download] [--copy] [--rid <rid>] [--output <directory>] [--force].");
        }
    }
    if (download && !copy && force)
    {
        throw new ArgumentException("Option '--force' requires copying; use it with '--copy'.");
    }
    var defaultAction = !download && !copy;
    if (download && rid == "all")
    {
        cancellation.CancelAfter(TimeSpan.FromMinutes(30));
        await MediaMtxInstaller.DownloadAllAsync(output, copy, force, cancellation.Token);
    }
    else
    {
        await MediaMtxInstaller.DeployAsync(rid, output, download, copy || defaultAction, force,
            skipExistingOutput: !download, cancellationToken: cancellation.Token);
    }
}
catch (OperationCanceledException)
{
    await Console.Out.WriteLineAsync("[MediaMTX] Warning - deployment was canceled or timed out.", CancellationToken.None);
}
catch (Exception exception)
{
    await Console.Out.WriteLineAsync($"[MediaMTX] Warning - deployment failed: {exception.Message}", CancellationToken.None);
}
