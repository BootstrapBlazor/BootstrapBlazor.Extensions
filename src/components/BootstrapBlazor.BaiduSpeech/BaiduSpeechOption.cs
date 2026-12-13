// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">百度语音服务的服务端配置。</para>
/// <para lang="en">Server-side settings for Baidu Speech.</para>
/// <para><version>11.1.0</version></para>
/// </summary>
public class BaiduSpeechOption
{
    /// <summary>
    /// <para lang="zh">获取或设置实时语音识别所需的应用 AppID。</para>
    /// <para lang="en">Gets or sets the application ID required for real-time recognition.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public int AppId { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置应用的 API Key。</para>
    /// <para lang="en">Gets or sets the application API key.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public string? ApiKey { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置语音合成鉴权所需的 Secret Key。</para>
    /// <para lang="en">Gets or sets the secret key required for speech synthesis.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public string? SecretKey { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置合成语速，范围为 0 到 15，默认为 5。</para>
    /// <para lang="en">Gets or sets the synthesis speed from 0 to 15. Defaults to 5.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public int Speed { get; set; } = 5;

    /// <summary>
    /// <para lang="zh">获取或设置识别连接或合成请求（含鉴权）的超时毫秒数。非正值不设置额外超时，不限制录音和播放时长。</para>
    /// <para lang="en">Gets or sets the recognition connection or synthesis request timeout, including authentication, in milliseconds. Nonpositive values add no timeout. Recording and playback are not timed.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public int Timeout { get; set; }

    internal static string ClientId { get; } = Guid.NewGuid().ToString("N");

    [MemberNotNull(nameof(ApiKey))]
    internal void ValidateApiKey()
    {
        if (string.IsNullOrWhiteSpace(ApiKey))
        {
            throw new InvalidOperationException("Baidu Speech requires an ApiKey.");
        }
    }

    internal static string NormalizeLanguage(string language) => language?.Trim().ToLowerInvariant() switch
    {
        "zh" or "zh-cn" => "zh",
        "en" or "en-us" => "en",
        _ => throw new NotSupportedException("Baidu Speech supports zh-CN and en-US.")
    };
}
