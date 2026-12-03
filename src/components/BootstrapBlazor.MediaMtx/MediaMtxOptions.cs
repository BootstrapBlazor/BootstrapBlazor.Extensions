// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Runtime.InteropServices;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">从服务器配置的 MediaMtxOptions 节读取的 MediaMTX 网关选项。</para>
/// <para lang="en">MediaMTX gateway options bound from the server's MediaMtxOptions configuration section.</para>
/// <para><version>11.0.0</version></para>
/// </summary>
public sealed class MediaMtxOptions
{
    /// <summary>
    /// <para lang="zh">获得/设置网关及控制 API 选项。</para>
    /// <para lang="en">Gets or sets the gateway and control API options.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public MediaMtxGatewayOptions Gateway { get; set; } = new();

    /// <summary>
    /// <para lang="zh">获得/设置 WebRTC 播放和 ICE 选项。</para>
    /// <para lang="en">Gets or sets the WebRTC playback and ICE options.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public MediaMtxWebRtcOptions WebRtc { get; set; } = new();

    /// <summary>
    /// <para lang="zh">获得/设置网关启动或连接外部网关时登记的摄像头，键为播放路径，值中的 Path 和 PlayUrl 被忽略。密码应通过安全配置源提供；环境变量可能被子进程继承。</para>
    /// <para lang="en">Gets or sets the cameras configured when starting or connecting to the gateway. Keys are playback paths; Path and PlayUrl in each value are ignored. Supply passwords through a secure configuration source; environment variables may be inherited by child processes.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    public Dictionary<string, MediaMtxCameraOptions> Cameras { get; set; } = new();
}

/// <summary>
/// <para lang="zh">MediaMTX 网关选项。</para>
/// <para lang="en">MediaMTX gateway options.</para>
/// <para><version>11.0.4</version></para>
/// </summary>
public sealed class MediaMtxGatewayOptions
{
    /// <summary>
    /// <para lang="zh">获得/设置是否连接由外部管理的本机网关，默认为 false。</para>
    /// <para lang="en">Gets or sets whether to connect to an externally managed local gateway. Defaults to false.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public bool UseExternalGateway { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置 MediaMTX 可执行文件路径，默认按当前平台选择应用目录下的工具；相对路径以应用目录为基准。</para>
    /// <para lang="en">Gets or sets the MediaMTX executable path. Defaults to the current platform's tool under the application directory; relative paths use that directory.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string MediaMtxPath { get; set; } = Path.Combine("mediamtx-tools",
        $"{PlatformName}-{RuntimeInformation.OSArchitecture.ToString().ToLowerInvariant()}",
        ExecuteableFileName);

    private static string PlatformName => OperatingSystem.IsWindows() ? "win" : OperatingSystem.IsMacOS() ? "osx" : "linux";

    private static string ExecuteableFileName => OperatingSystem.IsWindows() ? "mediamtx.exe" : "mediamtx";
    /// <summary>
    /// <para lang="zh">获得/设置仅供服务端使用的回环控制 API 端口，默认为 9997。</para>
    /// <para lang="en">Gets or sets the server-only loopback control API port. Defaults to 9997.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public int Port { get; set; } = 9997;

    /// <summary>
    /// <para lang="zh">获得/设置自管网关控制 API 密码；自管模式必填，共享宿主须配置相同值。</para>
    /// <para lang="en">Gets or sets the managed gateway control API password; required in managed mode and identical across hosts sharing a gateway.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string? Password { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置外部网关控制 API 的用户名，默认为 gateway。</para>
    /// <para lang="en">Gets or sets the external gateway control API user name. Defaults to gateway.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string ExternalUserName { get; set; } = "gateway";

    /// <summary>
    /// <para lang="zh">获得/设置外部网关控制 API 的密码，应通过安全配置源提供。</para>
    /// <para lang="en">Gets or sets the external gateway control API password; supply it through a secure configuration source.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string? ExternalPassword { get; set; }
}

/// <summary>
/// <para lang="zh">MediaMTX WebRTC 播放选项。</para>
/// <para lang="en">MediaMTX WebRTC playback options.</para>
/// <para><version>11.0.4</version></para>
/// </summary>
public sealed class MediaMtxWebRtcOptions
{
    /// <summary>
    /// <para lang="zh">获得/设置 WebRTC 播放页面和信令使用的回环 TCP 端口，默认为 8889。</para>
    /// <para lang="en">Gets or sets the loopback TCP port for the WebRTC player and signaling. Defaults to 8889.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public int Port { get; set; } = 8889;

    /// <summary>
    /// <para lang="zh">获得/设置经反向代理访问的 WebRTC 播放基址；未设置时使用回环地址，不改变 ICE 地址。</para>
    /// <para lang="en">Gets or sets the reverse-proxied WebRTC player base URL; defaults to loopback and does not change the ICE address.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string? PublicUrl { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置 WebRTC ICE 选项。</para>
    /// <para lang="en">Gets or sets the WebRTC ICE options.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public MediaMtxIceOptions Ice { get; set; } = new();

    internal Uri? GetPublicUri()
    {
        if (string.IsNullOrWhiteSpace(PublicUrl))
        {
            return null;
        }

        if (!Uri.TryCreate(PublicUrl, UriKind.Absolute, out var uri) ||
            !uri.IsWellFormedOriginalString() ||
            uri.Scheme is not ("http" or "https") ||
            uri.UserInfo.Length != 0 ||
            uri.Query.Length != 0 ||
            uri.Fragment.Length != 0)
        {
            throw new ArgumentException("WebRtc:PublicUrl must be an absolute HTTP or HTTPS URL without credentials, query or fragment.");
        }

        return new Uri($"{uri.AbsoluteUri.TrimEnd('/')}/");
    }
}

/// <summary>
/// <para lang="zh">MediaMTX WebRTC ICE 选项。</para>
/// <para lang="en">MediaMTX WebRTC ICE options.</para>
/// <para><version>11.0.4</version></para>
/// </summary>
public sealed class MediaMtxIceOptions
{
    /// <summary>
    /// <para lang="zh">获得/设置媒体 UDP 端口，默认为 8189。</para>
    /// <para lang="en">Gets or sets the media UDP port. Defaults to 8189.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public int Port { get; set; } = 8189;

    /// <summary>
    /// <para lang="zh">获得/设置自管网关的 UDP 监听 IP，默认为 127.0.0.1。</para>
    /// <para lang="en">Gets or sets the managed gateway's UDP listener IP. Defaults to 127.0.0.1.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public string Address { get; set; } = "127.0.0.1";

    /// <summary>
    /// <para lang="zh">获得/设置是否将网络接口地址作为 ICE 候选地址，默认为 false。</para>
    /// <para lang="en">Gets or sets whether network interface addresses are advertised as ICE candidates. Defaults to false.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public bool IpsFromInterfaces { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置额外公布的 ICE 主机，默认仅包含 127.0.0.1。</para>
    /// <para lang="en">Gets or sets additional ICE hosts. Defaults to 127.0.0.1.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public List<string>? AdditionalHosts { get; set; }
}
