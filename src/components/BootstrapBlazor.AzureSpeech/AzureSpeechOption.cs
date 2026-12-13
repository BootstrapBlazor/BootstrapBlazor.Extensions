// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure Speech 服务配置。</para>
/// <para lang="en">Configuration for the Azure Speech service.</para>
/// <para><version>11.0.1</version></para>
/// </summary>
public class AzureSpeechOption
{
    /// <summary>
    /// <para lang="zh">获取或设置 Azure Speech 资源的订阅密钥。</para>
    /// <para lang="en">Gets or sets the subscription key for the Azure Speech resource.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    [NotNull]
    public string? Key { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置 Azure Speech 资源的 HTTPS 终结点 URL。</para>
    /// <para lang="en">Gets or sets the HTTPS endpoint URL for the Azure Speech resource.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    [NotNull]
    public string? EndPoint { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置语音合成使用的声音名称。</para>
    /// <para lang="en">Gets or sets the voice name used for speech synthesis.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public string? SpeechSynthesisVoiceName { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置请求超时时长（毫秒）；小于或等于 0 时使用默认值。</para>
    /// <para lang="en">Gets or sets the request timeout in milliseconds; values less than or equal to 0 use the default.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    public int Timeout { get; set; }
}
