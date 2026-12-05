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
    /// <para lang="zh">获得或设置超时时长，默认值为 0，表示未设置。</para>
    /// <para lang="en">Gets or sets the timeout duration. The default is 0, meaning it is not set.</para>
    /// </summary>
    public int Timeout { get; set; }
}
