// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Diagnostics;

namespace BootstrapBlazor.Components;

static class MediaMtxToolInstaller
{
    internal static async Task EnsureInstalledAsync(string executable, CancellationToken cancellationToken)
    {
        var defaultPath = Path.GetFullPath(new MediaMtxOptions().MediaMtxPath, AppContext.BaseDirectory);
        var comparison = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (!string.Equals(executable, defaultPath, comparison))
        {
            throw new FileNotFoundException("Provision MediaMTX at the configured custom path before starting the gateway.", executable);
        }

        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(TimeSpan.FromMinutes(5));
        var toolPath = Path.Combine(AppContext.BaseDirectory, "mediamtx-tools", "cli");
        var cli = Path.Combine(toolPath, OperatingSystem.IsWindows() ? "bb-mediamtx.exe" : "bb-mediamtx");
        if (!File.Exists(cli))
        {
            await RunAsync("dotnet",
                ["tool", "install", "BootstrapBlazor.MediaMtx.Cli", "--prerelease", "--tool-path", toolPath],
                timeout.Token);
        }

        await RunAsync(cli, [], timeout.Token);
        if (!File.Exists(executable))
        {
            throw new FileNotFoundException("The MediaMTX CLI completed without deploying the expected executable.", executable);
        }
    }

    private static async Task RunAsync(string fileName, string[] arguments, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        var startInfo = new ProcessStartInfo(fileName)
        {
            WorkingDirectory = AppContext.BaseDirectory,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        };
        foreach (var argument in arguments)
        {
            startInfo.ArgumentList.Add(argument);
        }

        using var process = Process.Start(startInfo)
            ?? throw new InvalidOperationException($"Could not start {Path.GetFileName(fileName)}.");
        // Drain output without logging package-source credentials or inherited configuration.
        process.BeginOutputReadLine();
        process.BeginErrorReadLine();
        try
        {
            await process.WaitForExitAsync(cancellationToken);
        }
        catch (OperationCanceledException)
        {
            try
            {
                process.Kill(entireProcessTree: true);
            }
            catch (InvalidOperationException) when (process.HasExited)
            {
            }
            await process.WaitForExitAsync(CancellationToken.None);
            throw;
        }

        if (process.ExitCode != 0)
        {
            throw new InvalidOperationException($"{Path.GetFileName(fileName)} failed with exit code {process.ExitCode}. Verify the .NET SDK, package sources, network access and application directory permissions.");
        }
    }
}
