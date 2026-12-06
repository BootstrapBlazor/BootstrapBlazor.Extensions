// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using BootstrapBlazor.Components;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
/// <para lang="zh">BootstrapBlazor Azure OpenAI 服务扩展。</para>
/// <para lang="en">Service extensions for BootstrapBlazor Azure OpenAI.</para>
/// </summary>
public static class BootstrapBlazorAzureOpenAIServiceExtensions
{
    /// <summary>
    /// <para lang="zh">向依赖注入容器添加 Azure OpenAI 聊天服务及其配置选项。</para>
    /// <para lang="en">Adds the Azure OpenAI chat service and its options to the dependency injection container.</para>
    /// </summary>
    /// <param name="services">
    /// <para lang="zh">服务集合。</para>
    /// <para lang="en">The service collection.</para>
    /// </param>
    public static IServiceCollection AddBootstrapBlazorAzureOpenAIChatService(this IServiceCollection services)
    {
        services.AddOptionsMonitor<AzureOpenAIOption>();
        services.TryAddSingleton<IAzureOpenAIChatService, AzureOpenAIChatService>();

        return services;
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="services"></param>
    /// <returns></returns>
    public static IServiceCollection AddBootstrapBlazorAzureOpenAIImageService(this IServiceCollection services)
    {
        services.AddOptionsMonitor<AzureOpenAIOption>();
        services.TryAddSingleton<IAzureOpenAIImageService, AzureOpenAIImageService>();

        return services;
    }
}
