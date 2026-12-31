// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using BootstrapBlazor.Components;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
/// <para lang="zh">BootstrapBlazor Azure Speech 服务扩展类。</para>
/// <para lang="en">Service extensions for BootstrapBlazor Azure Speech.</para>
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    /// <para lang="zh">注册 Azure 语音识别和合成服务（在 .NET 8 及以上版本中同时注册键为 <c>BootstrapBlazor.AzureSpeech</c> 的键控服务）。</para>
    /// <para lang="en">Registers Azure speech recognition and synthesis services (also registers keyed services with key <c>BootstrapBlazor.AzureSpeech</c> on .NET 8 and later).</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="services"><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></param>
    /// <param name="configOptions"><para lang="zh">可选的 Azure Speech 配置委托。</para><para lang="en">The optional Azure Speech configuration delegate.</para></param>
    /// <returns><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></returns>
    public static IServiceCollection AddBootstrapBlazorAzureSpeech(this IServiceCollection services, Action<AzureSpeechOption>? configOptions = null)
    {
        services.AddHttpClient();
        services.AddMemoryCache();

        services.AddScoped<IRecognizerProvider, RecognizerProvider>();
        services.AddScoped<ISynthesizerProvider, SynthesizerProvider>();
#if NET8_0_OR_GREATER
        services.AddKeyedScoped<IRecognizerProvider, RecognizerProvider>("BootstrapBlazor.AzureSpeech");
        services.AddKeyedScoped<ISynthesizerProvider, SynthesizerProvider>("BootstrapBlazor.AzureSpeech");
#endif

        services.AddOptionsMonitor<AzureSpeechOption>();

        services.Configure<AzureSpeechOption>(option =>
        {
            configOptions?.Invoke(option);
        });
        return services;
    }
}
