// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">由服务端配置或 UI 提供的摄像头配置，不应持久化到浏览器或写入日志。</para>
/// <para lang="en">Camera configuration supplied by server-side configuration or UI. Do not persist it in the browser or write it to logs.</para>
/// <para><version>11.0.0</version></para>
/// </summary>
public sealed class MediaMtxCameraOptions
{
    /// <summary>
    /// <para lang="zh">获得/设置唯一的播放路径。建议调用方限制为小写字母开头，后接小写字母、数字或连字符，最长 63 个字符，排除名称 all；默认服务仅检查非空。例如：camera01</para>
    /// <para lang="en">Gets or sets the unique playback path. Callers should restrict it to a lowercase letter followed by lowercase letters, digits or hyphens, up to 63 characters, excluding all; the default service only checks that it is nonempty. For example: camera01</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    public string? Path { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置浏览器访问的完整 HTTP 或 HTTPS 播放页面地址，不应包含凭据。为 null 时使用 WebRtc.PublicUrl 或本机地址与 Path 生成播放地址；空字符串无效。此选项不改变网关监听和 ICE 配置。</para>
    /// <para lang="en">Gets or sets the complete browser-facing HTTP or HTTPS player URL without credentials. When null, the URL is built from WebRtc.PublicUrl or the loopback address and Path; an empty string is invalid. This option does not change listener or ICE configuration.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    public string? PlayUrl { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置不含用户信息的绝对 RTSP 或 RTSPS 地址，必须包含主机名。建议显式指定端口和流路径，不要在查询字符串中放置凭据。例如：rtsp://192.168.1.100:554/Streaming/Channels/101</para>
    /// <para lang="en">Gets or sets the absolute RTSP or RTSPS URL with a host and without user information. Specify the port and stream path explicitly, and do not put credentials in the query string. For example: rtsp://192.168.1.100:554/Streaming/Channels/101</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    public string? RtspUrl { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置未进行 URL 编码的摄像头用户名。</para>
    /// <para lang="en">Gets or sets the camera user name without URL encoding.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    public string? UserName { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置未进行 URL 编码的摄像头密码。未提供用户名时默认服务忽略密码。</para>
    /// <para lang="en">Gets or sets the camera password without URL encoding. The default service ignores the password when no user name is supplied.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    public string? Password { get; set; }
}
