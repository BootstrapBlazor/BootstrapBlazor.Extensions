// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">服务端动态摄像头管理。调用方负责身份认证、权限检查和 RTSP 目标地址的访问策略。</para>
/// <para lang="en">Server-side dynamic camera management. Callers must enforce authentication, authorization and RTSP destination access policies.</para>
/// <para lang="zh">默认实现处理有效的摄像头登记和删除请求时，若网关未运行则抛出 <see cref="InvalidOperationException"/>。</para>
/// <para lang="en">The default implementation throws <see cref="InvalidOperationException"/> for valid camera registration and deletion requests when the gateway is not running.</para>
/// <para><version>11.0.0</version></para>
/// </summary>
public interface IMediaMtxService
{
    /// <summary>
    /// <para lang="zh">确保网关已启动并就绪，失败时抛出异常。默认实现优先复用本机在 <c>Gateway:Port</c> 上已就绪且 API 密码一致的网关（同一服务实例的存活进程直接使用），无法复用时按配置启动新进程；外部网关模式连接已部署的本机网关。</para>
    /// <para lang="en">Ensures the gateway is running and ready, throwing an exception on failure. The default service first reuses a ready gateway on the local <c>Gateway:Port</c> whose Control API accepts the configured password (a live process owned by the same service instance is used directly), and starts a new process from configuration when reuse is not possible; external gateway mode connects to an independently deployed local gateway.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">网关就绪时完成的任务。</para><para lang="en">A task that completes when the gateway is ready.</para></returns>
    /// <exception cref="MediaMtxToolNotFoundException"><para lang="zh">默认实现找不到网关工具。</para><para lang="en">The default implementation cannot find the gateway tool.</para></exception>
    Task EnsureStartedAsync(CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">由宿主设置已就绪网关的 Control API 密码；传入 null 表示网关已停止。</para>
    /// <para lang="en">Sets the Control API password for the ready gateway; null indicates that the gateway has stopped. Intended for use by the host.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    /// <param name="apiPassword"><para lang="zh">网关密码，或表示停止的 null。</para><para lang="en">The gateway password, or null when stopped.</para></param>
    /// <returns><para lang="zh">状态更新成功时为 true；默认实现更新状态并清除已登记路径记录。</para><para lang="en">True when the state is updated; the default implementation updates the state and clears its registered path records.</para></returns>
    Task<bool> SetGatewayStateAsync(string? apiPassword);

    /// <summary>
    /// <para lang="zh">登记新路径或更新已有路径的摄像头源配置，返回播放 URL。摄像头 PlayUrl 为 null 时使用 WebRtc.PublicUrl 或同机回环地址与 Path 生成地址；空字符串不是有效的播放地址。更新可能中断现有播放；成功不代表源已连通。</para>
    /// <para lang="en">Registers a new path or updates the camera source configuration and returns its playback URL. When the camera's PlayUrl is null, builds the URL from WebRtc.PublicUrl or the loopback address and Path; an empty string is not a valid playback URL. Updates may interrupt existing playback; success does not verify source connectivity.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    /// <param name="camera"><para lang="zh">由管理 UI 提交的摄像头配置。</para><para lang="en">Camera configuration submitted by the management UI.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">播放 URL；自定义实现可返回 null 表示登记失败。默认实现失败时抛出异常。</para><para lang="en">The playback URL; custom implementations may return null on failure. The default implementation throws on failure.</para></returns>
    Task<string?> AddOrUpdateAsync(MediaMtxCameraOptions camera, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">显式删除摄像头路径，影响所有观看者；默认实现删除不存在的路径时抛出异常。</para>
    /// <para lang="en">Explicitly deletes a camera path for all viewers. The default implementation throws when the path does not exist.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    /// <param name="path"><para lang="zh">要删除的摄像头路径。</para><para lang="en">The camera path to delete.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">删除成功时为 true；自定义实现可返回 false 表示失败，默认实现失败时抛出异常。</para><para lang="en">True when deleted; custom implementations may return false on failure, while the default implementation throws.</para></returns>
    Task<bool> RemoveAsync(string path, CancellationToken cancellationToken = default);
}
