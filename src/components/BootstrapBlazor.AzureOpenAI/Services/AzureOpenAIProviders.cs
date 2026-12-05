// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Microsoft.Extensions.Configuration;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">具名 Azure OpenAI 提供者配置。</para>
/// <para lang="en">Configuration for a named Azure OpenAI provider.</para>
/// <para><version>11.0.1</version></para>
/// </summary>
public class AzureOpenAIProviders
{
    /// <summary>
    /// <para lang="zh">获取或设置提供者名称。</para>
    /// <para lang="en">Gets or sets the provider name.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    [NotNull]
    public string? Name { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置提供者的 Azure OpenAI 配置。</para>
    /// <para lang="en">Gets or sets the provider's Azure OpenAI configuration.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    [ConfigurationKeyName("AzureOpenAIOption")]
    public AzureOpenAIOption Option { get; set; } = new();
}
