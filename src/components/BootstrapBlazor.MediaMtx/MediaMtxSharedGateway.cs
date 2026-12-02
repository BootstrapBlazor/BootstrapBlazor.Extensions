// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text.Json;

namespace BootstrapBlazor.Components;

static class MediaMtxSharedGateway
{
    public sealed record State(int ProcessId, long ProcessStartTicks, string Executable, string Fingerprint, string Password);

    public static string GetDirectory()
    {
        var root = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        if (string.IsNullOrEmpty(root))
        {
            throw new InvalidOperationException("The local application data directory is unavailable.");
        }

        var directory = new DirectoryInfo(Path.Combine(root, "BootstrapBlazor", "mediamtx-gateways"));
        if (OperatingSystem.IsWindows())
        {
            var user = WindowsIdentity.GetCurrent().User ?? throw new InvalidOperationException("The current user identity is unavailable.");
            var security = new DirectorySecurity();
            security.SetOwner(user);
            security.SetAccessRuleProtection(isProtected: true, preserveInheritance: false);
            security.AddAccessRule(new FileSystemAccessRule(user, FileSystemRights.FullControl,
                InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            if (!directory.Exists)
            {
                directory.Create(security);
            }
            directory.Refresh();
            if ((directory.Attributes & FileAttributes.ReparsePoint) != 0 ||
                !user.Equals(directory.GetAccessControl().GetOwner(typeof(SecurityIdentifier))))
            {
                throw new InvalidOperationException("The MediaMTX gateway state directory is not owned by the current user.");
            }
            directory.SetAccessControl(security);
        }
        else
        {
            directory.Create();
            if ((directory.Attributes & FileAttributes.ReparsePoint) != 0)
            {
                throw new InvalidOperationException("The MediaMTX gateway state directory cannot be a symbolic link.");
            }
            if (Chown(directory.FullName, GetEffectiveUserId(), uint.MaxValue) != 0 ||
                Chmod(directory.FullName, 0x1C0) != 0)
            {
                throw new Win32Exception(Marshal.GetLastWin32Error(), "Cannot secure the MediaMTX gateway state directory.");
            }
        }

        return directory.FullName;
    }

    [DllImport("libc", EntryPoint = "chmod", SetLastError = true)]
    private static extern int Chmod(string path, uint mode);

    [DllImport("libc", EntryPoint = "chown", SetLastError = true)]
    private static extern int Chown(string path, uint owner, uint group);

    [DllImport("libc", EntryPoint = "geteuid")]
    private static extern uint GetEffectiveUserId();

    public static async Task<FileStream> AcquireAsync(string directory, int port, CancellationToken cancellationToken)
    {
        var path = Path.Combine(directory, $"{port}.lock");
        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            try
            {
                return new FileStream(path, FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None);
            }
            catch (IOException exception) when ((exception.HResult & 0xffff) is 11 or 32 or 33 or 35)
            {
                await Task.Delay(100, cancellationToken);
            }
        }
    }

    public static async Task<State?> ReadAsync(string path, CancellationToken cancellationToken)
    {
        if (!File.Exists(path))
        {
            return null;
        }
        await using var stream = File.OpenRead(path);
        var state = await JsonSerializer.DeserializeAsync<State>(stream, cancellationToken: cancellationToken);
        if (state is null || state.ProcessId <= 0 || state.ProcessStartTicks <= 0 ||
            string.IsNullOrEmpty(state.Executable) || string.IsNullOrEmpty(state.Fingerprint) ||
            string.IsNullOrEmpty(state.Password))
        {
            throw new InvalidDataException("The MediaMTX gateway state is invalid.");
        }
        return state;
    }

    public static async Task WriteAsync(string path, State state, CancellationToken cancellationToken)
    {
        var temporary = $"{path}.{Guid.NewGuid():N}.tmp";
        try
        {
            await using (var stream = new FileStream(temporary, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                await JsonSerializer.SerializeAsync(stream, state, cancellationToken: cancellationToken);
            }
            File.Move(temporary, path, overwrite: true);
        }
        finally
        {
            File.Delete(temporary);
        }
    }
}
