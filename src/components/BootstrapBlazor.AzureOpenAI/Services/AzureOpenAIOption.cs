// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 配置选项。</para>
/// <para lang="en">Configuration options for Azure OpenAI.</para>
/// </summary>
public class AzureOpenAIOption
{
    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI 服务端点。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI endpoint.</para>
    /// </summary>
    [NotNull]
    public string? Endpoint { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI API 密钥。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI API key.</para>
    /// </summary>
    [NotNull]
    public string? Key { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI 部署名称。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI deployment name.</para>
    /// </summary>
    [NotNull]
    public string? DeploymentName { get; set; }
}
