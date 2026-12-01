// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using BootstrapBlazor.Components;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
/// <para lang="zh">RTSP 服务的依赖注入扩展。</para>
/// <para lang="en">Dependency injection extensions for the RTSP service.</para>
/// <para><version>11.0.0</version></para>
/// </summary>
public static class MediaMtxServiceCollectionExtensions
{
    /// <summary>
    /// <para lang="zh">从 MediaMtx 配置节绑定选项，注册默认进程启动器和摄像头管理服务，不注册 HostedService。由组件初始化时调用 EnsureStartedAsync 检查并启动网关，默认工具缺失时通过 CLI 部署。保留已注册的自定义进程启动器。</para>
    /// <para lang="en">Binds options from the MediaMtx configuration section and registers the default process launcher and camera management service, without a hosted service. Component initialization calls EnsureStartedAsync to check and start the gateway, deploying missing default tools through the CLI. Preserves custom launchers.</para>
    /// <para><version>11.0.0</version></para>
    /// </summary>
    /// <param name="services"><para lang="zh">宿主服务集合。</para><para lang="en">The host's service collection.</para></param>
    /// <param name="configureOptions"><para lang="zh">可选的回调，用于覆盖从配置节绑定的选项。</para><para lang="en">An optional callback to override options bound from the configuration section.</para></param>
    /// <returns><para lang="zh">宿主服务集合。</para><para lang="en">The host's service collection.</para></returns>
    public static IServiceCollection AddMediaMtxService(this IServiceCollection services, Action<MediaMtxOptions>? configureOptions = null)
    {
        services.TryAddSingleton<IMediaMtxProcessLauncher, MediaMtxProcessLauncher>();

        services.AddOptionsMonitor<MediaMtxOptions>();
        services.Configure<MediaMtxOptions>(options =>
        {
            if (configureOptions is not null)
            {
                configureOptions(options);
            }
        });

        services.TryAddSingleton<IMediaMtxService, MediaMtxService>();
        return services;
    }
}
