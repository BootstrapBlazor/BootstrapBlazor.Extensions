// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure 文本翻译配置项。</para>
/// <para lang="en">Azure Text Translation options.</para>
/// </summary>
public class AzureTranslatorOption
{
    /// <summary>
    /// <para lang="zh">获得或设置由 Azure 提供的订阅 Key。</para>
    /// <para lang="en">Gets or sets the subscription Key provided by Azure.</para>
    /// </summary>
    [NotNull]
    public string? Key { get; set; }

    /// <summary>
    /// <para lang="zh">获得或设置由 Azure 提供的 Location/Region。</para>
    /// <para lang="en">Gets or sets the Location/Region provided by Azure.</para>
    /// </summary>
    [NotNull]
    public string? Region { get; set; }

    /// <summary>
    /// <para lang="zh">获得或设置翻译请求的总超时时长，单位为毫秒。默认值为 0，表示不设置总超时，SDK 的默认网络超时仍然有效。</para>
    /// <para lang="en">Gets or sets the overall translation request timeout in milliseconds. The default is 0, meaning no overall timeout is set; SDK network timeouts still apply.</para>
    /// </summary>
    public int Timeout { get; set; }
}
