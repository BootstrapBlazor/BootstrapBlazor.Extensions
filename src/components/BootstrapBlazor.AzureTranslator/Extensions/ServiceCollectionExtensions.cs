// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using BootstrapBlazor.Components;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
/// <para lang="zh">BootstrapBlazor 服务扩展类。</para>
/// <para lang="en">BootstrapBlazor service extension methods.</para>
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    /// <para lang="zh">注册 Azure 文本翻译服务。</para>
    /// <para lang="en">Registers the Azure Text Translation service.</para>
    /// </summary>
    /// <param name="services"><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></param>
    /// <param name="configOptions"><para lang="zh">可选的配置回调。</para><para lang="en">The optional configuration callback.</para></param>
    /// <returns><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></returns>
    public static IServiceCollection AddBootstrapBlazorAzureTranslator(this IServiceCollection services, Action<
        AzureTranslatorOption>? configOptions = null)
    {
        services.AddSingleton<IAzureTranslatorService, AzureTranslatorService>();
        services.AddOptionsMonitor<AzureTranslatorOption>();

        services.Configure<AzureTranslatorOption>(option =>
        {
            configOptions?.Invoke(option);
        });
        return services;
    }
}
