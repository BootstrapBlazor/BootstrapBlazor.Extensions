// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using BootstrapBlazor.MediaMtx.Cli;

if (args.Contains("--help") || args.Contains("-h"))
{
    await Console.Out.WriteLineAsync("""
        Usage: bb-mediamtx [--download [version]] [--copy] [--source <source>] [--rid <rid>] [--output <directory>] [--force]
               bb-mediamtx --help
               bb-mediamtx -h

        Without --download or --copy, copy missing files from the cache.
        --download [version]
                            Verify the cache for the selected RID; download from the selected source if missing
                            or invalid. Shows the download URL and progress. Does not copy by itself.
                            Omitted or empty uses v1.22.0; the leading 'v' may be omitted. Each version
                            has its own cache directory.
        --copy              Copy the executable and license from the verified cache without downloading.
                            Can be combined with --download.
        --source <source>   Select github.com (default), gitcode.com or gitee.com for downloads.
                            Sources share the same cache. Does not force a download or enable downloading.
        --rid <rid>         Select win-x64, linux-x64, linux-arm64, linux-arm, osx-x64, or osx-arm64.
                            Omitted or empty selects the current OS and architecture.
                            With --download, all prepares every supported RID; combined with --copy,
                            only the current RID is copied. all cannot be used for copy alone.
                            When preparing all RIDs, failures are reported and processing continues.
        --output <directory> Base directory for copies; defaults to the current working directory.
                            Relative paths are based on the current working directory.
                            Files go to mediamtx-tools/<rid> under this directory.
        --force             Overwrite existing output files; does not force a download.
                            Cannot be used with --download unless --copy is also specified.
        --help, -h          Show this help without performing other actions.

        Existing output files are preserved unless --force is used. Copy-only skips cache validation
        when both output files already exist. The cache is under local application data in
        BootstrapBlazor/mediamtx. Options, sources and RIDs are case-sensitive; options other than help
        cannot be repeated.
        Failures and cancellations are warnings and do not produce a nonzero exit code.

        Examples:
          bb-mediamtx --download
          bb-mediamtx --download v1.22.0
          bb-mediamtx --download --source gitcode.com
          bb-mediamtx --download --source gitee.com
          bb-mediamtx --download --rid all
          bb-mediamtx --download --copy --rid linux-arm64 --output publish
          bb-mediamtx --copy --rid linux-arm64 --output publish --force
        """, CancellationToken.None);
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
    string? source = null;
    var ridSpecified = false;
    var force = false;
    var download = false;
    var copy = false;
    var version = MediaMtxInstaller.DefaultVersion;
    for (var index = 0; index < args.Length; index++)
    {
        switch (args[index])
        {
            case "--force" when !force:
                force = true;
                break;
            case "--download" when !download:
                download = true;
                if (index + 1 < args.Length && !args[index + 1].StartsWith("--", StringComparison.Ordinal))
                {
                    var versionArgument = args[++index].Trim();
                    if (versionArgument.Length > 0)
                    {
                        version = MediaMtxInstaller.NormalizeVersion(versionArgument);
                    }
                }
                break;
            case "--copy" when !copy:
                copy = true;
                break;
            case "--source" when source is null:
                if (index + 1 == args.Length || args[index + 1].StartsWith("--", StringComparison.Ordinal) ||
                    string.IsNullOrWhiteSpace(args[index + 1]))
                {
                    throw new ArgumentException("Option '--source' requires github.com, gitcode.com or gitee.com.");
                }
                source = args[++index].Trim();
                if (source is not ("github.com" or "gitcode.com" or "gitee.com"))
                {
                    throw new ArgumentException($"Unsupported source '{source}'. Supported sources: github.com, gitcode.com, gitee.com.");
                }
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
                throw new ArgumentException("Usage: bb-mediamtx [--download [version]] [--copy] [--source <source>] [--rid <rid>] [--output <directory>] [--force].");
        }
    }
    if (download && !copy && force)
    {
        throw new ArgumentException("Option '--force' requires copying; use it with '--copy'.");
    }
    source ??= "github.com";
    var defaultAction = !download && !copy;
    if (download && rid == "all")
    {
        cancellation.CancelAfter(TimeSpan.FromMinutes(30));
        await MediaMtxInstaller.DownloadAllAsync(source, version, output, copy, force, cancellation.Token);
    }
    else
    {
        await MediaMtxInstaller.DeployAsync(source, version, rid, output, download, copy || defaultAction, force,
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
