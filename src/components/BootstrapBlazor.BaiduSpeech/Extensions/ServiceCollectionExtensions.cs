// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using BootstrapBlazor.Components;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
/// <para lang="zh">BootstrapBlazor 百度语音服务扩展类。</para>
/// <para lang="en">Service extensions for BootstrapBlazor Baidu Speech.</para>
/// <para><version>11.1.0</version></para>
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    /// <para lang="zh">在 Blazor 交互式服务端注册百度实时语音识别和语音合成服务（在 .NET 8 及以上版本中同时注册键为 <c>BootstrapBlazor.BaiduSpeech</c> 的键控服务）。</para>
    /// <para lang="en">Registers Baidu real-time speech recognition and synthesis for interactive server-side Blazor (also registers keyed services with key <c>BootstrapBlazor.BaiduSpeech</c> on .NET 8 and later).</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="services"><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></param>
    /// <param name="configOptions"><para lang="zh">可选的配置委托。</para><para lang="en">The optional configuration callback.</para></param>
    /// <returns><para lang="zh">服务集合。</para><para lang="en">The service collection.</para></returns>
    public static IServiceCollection AddBootstrapBlazorBaiduSpeech(this IServiceCollection services, Action<BaiduSpeechOption>? configOptions = null)
    {
        if (OperatingSystem.IsBrowser())
        {
            throw new PlatformNotSupportedException("Register Baidu Speech on the server to keep application credentials private.");
        }

        services.AddHttpClient();
        services.AddSingleton<SynthesisClient>();
        services.AddScoped<IRecognizerProvider, RecognizerProvider>();
        services.AddScoped<ISynthesizerProvider, SynthesizerProvider>();
#if NET8_0_OR_GREATER
        services.AddKeyedScoped<IRecognizerProvider, RecognizerProvider>("BootstrapBlazor.BaiduSpeech");
        services.AddKeyedScoped<ISynthesizerProvider, SynthesizerProvider>("BootstrapBlazor.BaiduSpeech");
#endif
        services.AddOptionsMonitor<BaiduSpeechOption>();
        if (configOptions is not null)
        {
            services.Configure(configOptions);
        }
        return services;
    }
}
