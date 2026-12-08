// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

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
    /// <para lang="zh">向依赖注入容器添加 Azure OpenAI 聊天、图像及 MAI 图像服务和配置选项。</para>
    /// <para lang="en">Adds Azure OpenAI chat, image, and MAI image services and their options to the dependency injection container.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="services">
    /// <para lang="zh">服务集合。</para>
    /// <para lang="en">The service collection.</para>
    /// </param>
    public static IServiceCollection AddBootstrapBlazorAzureOpenAIService(this IServiceCollection services)
    {
        services.AddHttpClient();
        services.AddOptionsMonitor<AzureOpenAIOptions>();
        services.TryAddScoped<IAzureOpenAIChatService, AzureOpenAIChatService>();
        services.TryAddScoped<IAzureOpenAIImageService, AzureOpenAIImageService>();
        services.TryAddScoped<IAzureMaiImageService, AzureMaiImageService>();

        return services;
    }
}
