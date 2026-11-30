// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Microsoft.AspNetCore.Components;
using System.Web;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">通过 MediaMTX 播放页面以 WebRTC 方式实时预览海康威视摄像机</para>
/// <para lang="en">Displays a live WebRTC preview from a Hikvision camera using the MediaMTX player page</para>
/// <para><version>11.0.2</version></para>
/// </summary>
public partial class HikVisionWebRtc
{
    /// <summary>
    /// <para lang="zh">获得/设置浏览器访问的 WebRTC 播放页面地址，例如经 nginx 代理后的完整地址，不应包含凭据，应保留播放路径结尾的 /。如 http://camera.blazor.zone/hikvision/</para>
    /// <para lang="en">Gets or sets the browser-accessible WebRTC player URL, such as a complete URL behind an nginx proxy, without credentials. Keep the trailing / of the player path.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    [Parameter]
    public string? WebRtcUrl { get; set; }

    /// <summary>
    /// <para lang="zh">获得/设置 播放器的无障碍标题</para>
    /// <para lang="en">Gets or sets the accessible title of the player</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    [Parameter]
    public string Title { get; set; } = "WebRTC";

    /// <summary>
    /// <para lang="zh">获得/设置是否静音，默认值为 true，此时保留原播放地址。设为 false 时添加 muted=false，有声自动播放仍受浏览器策略限制。</para>
    /// <para lang="en">Gets or sets whether playback is muted. Defaults to true, preserving the original player URL. Set to false to add muted=false; audible autoplay remains subject to browser policies.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    [Parameter]
    public bool IsMuted { get; set; } = true;

    private string? ClassString => CssBuilder.Default("ratio ratio-16x9")
        .AddClassFromAttributes(AdditionalAttributes)
        .Build();

    private string? StyleString => CssBuilder.Default()
        .AddStyleFromAttributes(AdditionalAttributes)
        .Build();

    private Uri? PlayerUrl => GetPlayerUrl();

    private Uri? GetPlayerUrl()
    {
        if (!Uri.TryCreate(WebRtcUrl, UriKind.Absolute, out var url) ||
            url.Scheme is not ("http" or "https") || url.UserInfo.Length != 0)
        {
            return null;
        }

        if (IsMuted)
        {
            return url;
        }

        var query = HttpUtility.ParseQueryString(url.Query);
        query["muted"] = "false";
        return new UriBuilder(url) { Query = query.ToString() }.Uri;
    }
}
