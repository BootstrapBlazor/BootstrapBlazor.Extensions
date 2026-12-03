// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace BootstrapBlazor.Components;

sealed partial class MediaMtxService
{
    private const string Loopback = "127.0.0.1";
    private const string RestartHint = "Check the port configuration and stop any other process occupying the address, then restart the application.";
    private static readonly TimeSpan _startupTimeout = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan _probeInterval = TimeSpan.FromMilliseconds(100);
    private static readonly TimeSpan _stopTimeout = TimeSpan.FromSeconds(5);
    private Process? _process;
    private bool _externalReady;
    private DateTimeOffset _externalStarted;
    private readonly SemaphoreSlim _startupGate = new(1, 1);
    private readonly CancellationTokenSource _stopping = new();

    public async Task EnsureStartedAsync(CancellationToken cancellationToken = default)
    {
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, _stopping.Token);
        await _startupGate.WaitAsync(linked.Token);
        try
        {
            linked.Token.ThrowIfCancellationRequested();
            if (options.Value.UseExternalGateway)
            {
                if (options.Value.WebRtcConfigPath is not null)
                {
                    throw new InvalidOperationException("WebRtcConfigPath is only supported by the managed gateway.");
                }
                await ConnectExternalGatewayAsync(linked.Token);
                return;
            }

            if (_process is { HasExited: false })
            {
                return;
            }

            await ReleaseGatewayAsync();
            try
            {
                if (!await StartGatewayAsync(linked.Token))
                {
                    throw new InvalidOperationException("The MediaMTX gateway could not be started. Check the server logs.");
                }
            }
            catch
            {
                await ReleaseGatewayAsync();
                throw;
            }
        }
        finally
        {
            _startupGate.Release();
        }
    }

    private async Task ConnectExternalGatewayAsync(CancellationToken cancellationToken)
    {
        var settings = options.Value;
        var userName = settings.ExternalApiUserName;
        var password = settings.ExternalApiPassword;
        if (string.IsNullOrWhiteSpace(userName) || userName.Contains(':') || string.IsNullOrEmpty(password))
        {
            throw new InvalidOperationException("External MediaMTX gateway credentials are required.");
        }
        try
        {
            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeout.CancelAfter(_startupTimeout);
            using var request = _client.CreateAuthorizationRequest(HttpMethod.Get, "info", password, userName);
            using var response = await _client.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, timeout.Token);
            if (response.StatusCode != HttpStatusCode.OK)
            {
                throw new HttpRequestException($"External MediaMTX gateway readiness check failed with HTTP {(int)response.StatusCode}.",
                    null, response.StatusCode);
            }

            using var stream = await response.Content.ReadAsStreamAsync(timeout.Token);
            using var info = await JsonDocument.ParseAsync(stream, cancellationToken: timeout.Token);
            if (info.RootElement.ValueKind != JsonValueKind.Object ||
                !info.RootElement.TryGetProperty("started", out var startedValue) ||
                startedValue.ValueKind != JsonValueKind.String ||
                !startedValue.TryGetDateTimeOffset(out var started))
            {
                throw new InvalidDataException("External MediaMTX gateway returned invalid readiness information.");
            }

            if (_externalReady && _externalStarted == started)
            {
                return;
            }

            _externalReady = false;
            await SetGatewayStateAsync(password);
            foreach (var (path, camera) in settings.Cameras)
            {
                await AddOrUpdateAsync(new MediaMtxCameraOptions
                {
                    Path = path,
                    RtspUrl = camera.RtspUrl,
                    UserName = camera.UserName,
                    Password = camera.Password
                }, cancellationToken);
            }
            _externalStarted = started;
            _externalReady = true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested && _externalReady)
        {
            throw;
        }
        catch
        {
            _externalReady = false;
            await SetGatewayStateAsync(null);
            throw;
        }
    }

    private async Task<bool> StartGatewayAsync(CancellationToken cancellationToken)
    {
        if (!launcher.IsSupported)
        {
            logger.LogWarning("The registered MediaMTX platform launcher does not support this operating system or OS architecture; the gateway is disabled.");
            return false;
        }

        var settings = options.Value;
        var apiPassword = settings.ApiPassword;
        if (string.IsNullOrWhiteSpace(apiPassword))
        {
            throw new InvalidOperationException("MediaMtxOptions:ApiPassword is required for the managed gateway.");
        }
        var executable = Path.GetFullPath(settings.MediaMtxPath, AppContext.BaseDirectory);
        if (!File.Exists(executable))
        {
            throw new MediaMtxToolNotFoundException(executable);
        }

        var httpAddress = $"{Loopback}:{settings.WebRtcPort}";
        var apiAddress = $"{Loopback}:{settings.ApiPort}";
        var webRtc = await MediaMtxWebRtcConfiguration.LoadAsync(settings.WebRtcConfigPath, settings.WebRtcIcePort, cancellationToken);
        var publicUri = settings.GetWebRtcPublicUri();
        var cameraSources = new Dictionary<string, string>();
        var cameras = settings.Cameras.OrderBy(item => item.Key, StringComparer.Ordinal)
            .ToDictionary(item => item.Key, item => item.Value, StringComparer.Ordinal);
        var config = CreateConfiguration(cameras, httpAddress, webRtc, apiAddress, publicUri, cameraSources);
        using var sha = SHA256.Create();
        using var executableStream = File.OpenRead(executable);
        var fingerprintInput = JsonSerializer.SerializeToUtf8Bytes(new
        {
            Executable = Convert.ToHexString(sha.ComputeHash(executableStream)),
            Configuration = config,
            Sources = cameraSources.OrderBy(item => item.Key, StringComparer.Ordinal).ToArray()
        });
        var fingerprint = Convert.ToHexString(SHA256.HashData(fingerprintInput));
        var directory = MediaMtxSharedGateway.GetDirectory();
        await using var sharedLock = await MediaMtxSharedGateway.AcquireAsync(directory, settings.ApiPort, cancellationToken);
        var statePath = Path.Combine(directory, $"{settings.ApiPort}.json");
        var state = await MediaMtxSharedGateway.ReadAsync(statePath, cancellationToken);
        if (state is not null && GetRecordedProcess(state) is { } existing)
        {
            try
            {
                if (!string.Equals(state.Fingerprint, fingerprint, StringComparison.Ordinal))
                {
                    var pathComparison = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
                    if (!string.Equals(state.Executable, executable, pathComparison))
                    {
                        throw new InvalidOperationException("The existing MediaMTX gateway has different configuration and executable path. Stop it before changing the gateway configuration.");
                    }

                    logger.LogWarning("Stopping the existing MediaMTX gateway (PID {ProcessId}) because its configuration changed. Executable: {ExecutablePath}.",
                        existing.Id, executable);
                    await TerminateProcessAsync(existing, cancellationToken);
                    File.Delete(statePath);
                    existing.Dispose();
                }
                else
                {
                    using var reuseTimeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                    reuseTimeout.CancelAfter(_startupTimeout);
                    await WaitForControlApiAsync(apiAddress, apiPassword, reuseTimeout.Token);
                    if (existing.HasExited)
                    {
                        throw new InvalidOperationException("The existing MediaMTX gateway exited during readiness verification.");
                    }
                    await SetGatewayStateAsync(apiPassword);
                    _process = existing;
                    logger.LogInformation("Reusing the MediaMTX gateway (PID {ProcessId}).", existing.Id);
                    return true;
                }
            }
            catch
            {
                existing.Dispose();
                throw;
            }
        }

        if (!IsPortAvailable(new IPEndPoint(IPAddress.Loopback, settings.WebRtcPort), ProtocolType.Tcp) |
            !IsPortAvailable(new IPEndPoint(IPAddress.Loopback, settings.ApiPort), ProtocolType.Tcp) |
            !IsPortAvailable(webRtc.IceEndpoint, ProtocolType.Udp))
        {
            return false;
        }
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(_startupTimeout);

        Process? process = null;
        var configPath = Path.Combine(directory, $"{settings.ApiPort}.yml");
        try
        {
            await File.WriteAllTextAsync(configPath, config, timeout.Token);
            process = StartMediaMtx(launcher, executable, configPath, apiPassword, cameraSources);
            _process = process;
            var processPath = await GetStartedProcessPathAsync(process, timeout.Token);
            state = new(process.Id, process.StartTime.ToUniversalTime().Ticks, processPath, fingerprint);
            await MediaMtxSharedGateway.WriteAsync(statePath, state, timeout.Token);

            var exited = process.WaitForExitAsync(timeout.Token);
            var ready = WaitForControlApiAsync(apiAddress, apiPassword, timeout.Token);
            var completed = await Task.WhenAny(ready, exited);
            await completed;
            timeout.Token.ThrowIfCancellationRequested();
            if (process.HasExited)
            {
                logger.LogError("MediaMTX exited before the gateway was ready (exit code {ExitCode}); the RTSP gateway is disabled. Verify the MediaMTX version and listener ports. {RestartHint}",
                    process.ExitCode, RestartHint);
                throw new InvalidOperationException("The MediaMTX gateway exited before it was ready.");
            }
            await SetGatewayStateAsync(apiPassword);
            logger.LogInformation("MediaMTX gateway is ready (PID {ProcessId}). Executable: {ExecutablePath}; WebRTC base URL: {PlayerUrl}; ICE (UDP): {IceAddress}.",
                process.Id, executable, $"http://{httpAddress}/", webRtc.IceEndpoint);
            return true;
        }
        catch
        {
            if (process is not null)
            {
                _process = null;
                try
                {
                    await TerminateProcessAsync(process, CancellationToken.None);
                    File.Delete(statePath);
                }
                finally
                {
                    process.Dispose();
                }
            }
            throw;
        }
        finally
        {
            timeout.Cancel();
        }
    }

    private static async Task<string> GetStartedProcessPathAsync(Process process, CancellationToken cancellationToken)
    {
        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            process.Refresh();
            if (process.HasExited)
            {
                throw new InvalidOperationException($"The MediaMTX process exited before it was ready (exit code {process.ExitCode}).");
            }
            if (process.MainModule?.FileName is { Length: > 0 } path)
            {
                return path;
            }
            await Task.Delay(_probeInterval, cancellationToken);
        }
    }

    private static Process? GetRecordedProcess(MediaMtxSharedGateway.State state)
    {
        Process process;
        try
        {
            process = Process.GetProcessById(state.ProcessId);
        }
        catch (ArgumentException)
        {
            return null;
        }

        try
        {
            if (process.HasExited || process.StartTime.ToUniversalTime().Ticks != state.ProcessStartTicks)
            {
                process.Dispose();
                return null;
            }
            var path = process.MainModule?.FileName;
            var comparison = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
            if (!string.Equals(path, state.Executable, comparison))
            {
                process.Dispose();
                return null;
            }
            return process;
        }
        catch (InvalidOperationException)
        {
            process.Dispose();
            return null;
        }
        catch
        {
            process.Dispose();
            throw;
        }
    }

    private static async Task WaitForControlApiAsync(string apiAddress, string apiPassword, CancellationToken cancellationToken)
    {
        using var client = new HttpClient(new HttpClientHandler { UseProxy = false, AllowAutoRedirect = false })
        {
            BaseAddress = new Uri($"http://{apiAddress}/v3/")
        };
        while (true)
        {
            using var request = client.CreateAuthorizationRequest(HttpMethod.Get, "info", apiPassword);
            HttpStatusCode? statusCode = null;
            try
            {
                using var response = await client.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
                if (response.StatusCode == HttpStatusCode.OK)
                {
                    return;
                }
                statusCode = response.StatusCode;
            }
            catch (HttpRequestException)
            {
            }
            if (statusCode is HttpStatusCode.Unauthorized or HttpStatusCode.Forbidden)
            {
                throw new HttpRequestException($"MediaMTX Control API rejected the configured password with HTTP {(int)statusCode}.",
                    null, statusCode);
            }
            await Task.Delay(_probeInterval, cancellationToken);
        }
    }

    private bool IsPortAvailable(IPEndPoint endpoint, ProtocolType protocol)
    {
        try
        {
            using var socket = new Socket(endpoint.AddressFamily,
                protocol == ProtocolType.Tcp ? SocketType.Stream : SocketType.Dgram, protocol);
            if (endpoint.AddressFamily == AddressFamily.InterNetworkV6)
            {
                socket.DualMode = false;
            }
            socket.ExclusiveAddressUse = true;
            socket.Bind(endpoint);
            return true;
        }
        catch (SocketException exception)
        {
            logger.LogError("MediaMTX cannot bind to {Address}:{Port} ({Protocol}); the address may already be in use or unavailable (socket error: {SocketError}). The RTSP gateway is disabled. {RestartHint}",
                endpoint.Address, endpoint.Port, protocol, exception.SocketErrorCode, RestartHint);
            return false;
        }
    }

    private static async Task TerminateProcessAsync(Process process, CancellationToken cancellationToken)
    {
        if (!process.HasExited)
        {
            try
            {
                process.Kill();
            }
            catch (InvalidOperationException) when (process.HasExited)
            {
                // The process exited before Kill completed.
            }
        }
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(_stopTimeout);
        await process.WaitForExitAsync(timeout.Token).ConfigureAwait(false);
    }

    private static string CreateConfiguration(Dictionary<string, MediaMtxCameraOptions> cameras, string httpAddress, MediaMtxWebRtcConfiguration webRtc,
        string apiAddress, Uri? publicUri, Dictionary<string, string> cameraSources)
    {
        // JSON-quoted strings are valid YAML scalars and safely escape configuration values.
        static string Quote(string value) => JsonSerializer.Serialize(value);

        var config = new StringBuilder();
        config.AppendLine("metrics: false")
            .AppendLine("pprof: false")
            .AppendLine("playback: false")
            .AppendLine("rtsp: false")
            .AppendLine("rtmp: false")
            .AppendLine("hls: false")
            .AppendLine("srt: false")
            .AppendLine("moq: false")
            .AppendLine("api: true")
            .AppendLine($"apiAddress: {Quote(apiAddress)}")
            .AppendLine("apiEncryption: false")
            .AppendLine("authMethod: internal")
            .AppendLine("authInternalUsers:")
            .AppendLine("  - user: gateway")
            .AppendLine($"    ips: [{Quote(Loopback)}]")
            .AppendLine("    permissions:")
            .AppendLine("      - action: api")
            .AppendLine("  - user: any")
            .AppendLine("    permissions:")
            .AppendLine("      - action: read")
            .AppendLine("webrtc: true")
            .AppendLine($"webrtcAddress: {Quote(httpAddress)}")
            .AppendLine("webrtcEncryption: false")
            .AppendLine($"webrtcLocalUDPAddress: {Quote(webRtc.IceEndpoint.ToString())}")
            .AppendLine($"webrtcIPsFromInterfaces: {webRtc.IpsFromInterfaces.ToString().ToLowerInvariant()}")
            .AppendLine($"webrtcAdditionalHosts: [{string.Join(", ", webRtc.AdditionalHosts.Select(Quote))}]")
            .AppendLine("webrtcAllowOrigins:")
            .AppendLine($"  - {Quote($"http://{httpAddress}")}");
        if (publicUri is not null)
        {
            var publicOrigin = publicUri.GetLeftPart(UriPartial.Authority);
            if (!string.Equals(publicOrigin, $"http://{httpAddress}", StringComparison.OrdinalIgnoreCase))
            {
                config.AppendLine($"  - {Quote(publicOrigin)}");
            }
        }
        config.AppendLine("logDestinations: []");

        if (cameras.Count > 0)
        {
            config.AppendLine("paths:");
            foreach (var (path, camera) in cameras)
            {
                var source = MediaMtxService.BuildRtspSourceUrl(camera)
                    ?? throw new ArgumentException("Camera URL must be an absolute RTSP or RTSPS URL.", nameof(cameras));
                config.AppendLine($"  {Quote(path)}:")
                    .AppendLine("    rtspTransport: tcp")
                    .AppendLine("    sourceOnDemand: true");
                cameraSources.Add($"MTX_PATHS_{path.ToUpperInvariant()}_SOURCE", source);
            }
        }
        return config.ToString();
    }

    private static Process StartMediaMtx(IMediaMtxProcessLauncher launcher, string executable, string configPath,
        string apiPassword, Dictionary<string, string> cameraSources)
    {
        var startInfo = new ProcessStartInfo(executable)
        {
            UseShellExecute = false,
            CreateNoWindow = true
        };
        startInfo.ArgumentList.Add(configPath);
        var environment = startInfo.Environment;
        foreach (var key in environment.Keys.ToArray())
        {
            if (key.StartsWith("MTX_", StringComparison.OrdinalIgnoreCase) ||
                key.StartsWith("RTSP_", StringComparison.OrdinalIgnoreCase) ||
                IsSourceConfiguration(key))
            {
                environment.Remove(key);
            }
        }
        environment["MTX_AUTHINTERNALUSERS_0_PASS"] = apiPassword;
        foreach (var (key, source) in cameraSources)
        {
            environment[key] = source;
        }

        return launcher.Start(startInfo);
    }

    private static bool IsSourceConfiguration(string key)
    {
        var name = key.AsSpan();
        if (name.StartsWith("ASPNETCORE_", StringComparison.OrdinalIgnoreCase))
        {
            name = name["ASPNETCORE_".Length..];
        }
        else if (name.StartsWith("DOTNET_", StringComparison.OrdinalIgnoreCase))
        {
            name = name["DOTNET_".Length..];
        }

        return name.StartsWith("MediaMtx__", StringComparison.OrdinalIgnoreCase) ||
            name.StartsWith("MediaMtx:", StringComparison.OrdinalIgnoreCase);
    }

    private async Task ReleaseGatewayAsync()
    {
        try
        {
            await SetGatewayStateAsync(null).ConfigureAwait(false);
            if (_process is { } process)
            {
                _process = null;
                process.Dispose();
            }
        }
        catch (Exception exception)
        {
            logger.LogError(exception, "Failed to release the MediaMTX gateway handle cleanly.");
        }
    }
}
