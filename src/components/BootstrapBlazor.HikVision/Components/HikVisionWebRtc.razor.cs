// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using Microsoft.Extensions.Logging;
using System.Web;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">通过 MediaMTX 播放页面以 WebRTC 方式实时预览海康威视摄像机</para>
/// <para lang="en">Displays a live WebRTC preview from a Hikvision camera using the MediaMTX player page</para>
/// <para><version>11.0.2</version></para>
/// </summary>
public partial class HikVisionWebRtc : IDisposable
{
    /// <summary>
    /// <para lang="zh">获得/设置摄像头配置。首次交互渲染时调用 IMediaMtxService 启动网关并登记摄像头，就绪后显示播放器。需在服务端注册 AddMediaMtxService。</para>
    /// <para lang="en">Gets or sets the camera options. On the first interactive render, calls IMediaMtxService to start the gateway and register the camera before displaying the player. Requires AddMediaMtxService on the server.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    [Parameter]
    public MediaMtxCameraOptions? Options { get; set; }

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

    [Inject, NotNull]
    private IStringLocalizer<HikVisionWebRtc>? Localizer { get; set; }

    [Inject, NotNull]
    private ILogger<HikVisionWebRtc>? Log { get; set; }

    [Inject, NotNull]
    private IMediaMtxService? MediaMtxService { get; set; }

    private string? ClassString => CssBuilder.Default("ratio ratio-16x9")
        .AddClassFromAttributes(AdditionalAttributes)
        .Build();

    private string? StyleString => CssBuilder.Default()
        .AddStyleFromAttributes(AdditionalAttributes)
        .Build();

    private Uri? PlayerUrl => GetPlayerUrl();

    private bool _initializing = true;

    private string? _registeredUrl;

    private readonly CancellationTokenSource _initializationCancellation = new();

    private bool _disposed;

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (!firstRender || _disposed)
        {
            return;
        }

        var cancellationToken = _initializationCancellation.Token;
        if (Options is { } options)
        {
            var started = await EnsureStartedAsync(cancellationToken);
            if (started)
            {
                _registeredUrl = await RegisterUrl(options, cancellationToken);
            }
        }
        _initializing = false;
        if (!_disposed)
        {
            StateHasChanged();
        }
    }

    private async Task<bool> EnsureStartedAsync(CancellationToken cancellationToken)
    {
        var started = false;
        try
        {
            started = await MediaMtxService.EnsureStartedAsync(cancellationToken);
            cancellationToken.ThrowIfCancellationRequested();
            if (!started)
            {
                throw new InvalidOperationException("The MediaMTX gateway could not be started.");
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            // cancellation requested, do not log as an error
        }
        catch (Exception ex)
        {
            Log.LogError(ex, "Failed to start the MediaMTX gateway. Check the installation, network access, and listener ports.");
        }
        return started;
    }

    private async Task<string?> RegisterUrl(MediaMtxCameraOptions options, CancellationToken cancellationToken)
    {
        string? registeredUrl = null;
        try
        {
            registeredUrl = await MediaMtxService.AddOrUpdateAsync(options, cancellationToken);
            cancellationToken.ThrowIfCancellationRequested();
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            // cancellation requested, do not log as an error
        }
        catch (Exception ex)
        {
            Log.LogError(ex, "Failed to register the camera for WebRTC preview. Check the camera path and RTSP URL.");
        }
        return registeredUrl;
    }

    private Uri? GetPlayerUrl()
    {
        if (!Uri.TryCreate(Options?.PlayUrl ?? _registeredUrl, UriKind.Absolute, out var url) ||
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

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    public void Dispose()
    {
        if (_disposed)
        {
            return;
        }

        _disposed = true;
        _initializationCancellation.Cancel();
        _initializationCancellation.Dispose();
        GC.SuppressFinalize(this);
    }
}
