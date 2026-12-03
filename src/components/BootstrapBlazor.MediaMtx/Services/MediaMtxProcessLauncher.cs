// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Diagnostics;
using System.Runtime.InteropServices;

namespace BootstrapBlazor.Components;

sealed class MediaMtxProcessLauncher : IMediaMtxProcessLauncher
{
    public bool IsSupported => RuntimeInformation.OSArchitecture switch
    {
        Architecture.X64 => OperatingSystem.IsWindows() || OperatingSystem.IsLinux() || OperatingSystem.IsMacOS(),
        Architecture.Arm64 => OperatingSystem.IsLinux() || OperatingSystem.IsMacOS(),
        Architecture.Arm => OperatingSystem.IsLinux(),
        _ => false
    };

    public Process Start(ProcessStartInfo startInfo)
    {
        if (!IsSupported)
        {
            throw new PlatformNotSupportedException($"MediaMTX does not support {RuntimeInformation.OSDescription} ({RuntimeInformation.OSArchitecture}).");
        }

        return Process.Start(startInfo) ?? throw new InvalidOperationException("Failed to start the MediaMTX process.");
    }
}
