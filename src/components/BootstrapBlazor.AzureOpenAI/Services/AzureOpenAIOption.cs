// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 服务选项。</para>
/// <para lang="en">Azure OpenAI service options.</para>
/// <para><version>11.0.3</version></para>
/// </summary>
public class AzureOpenAIOption
{
    /// <summary>
    /// <para lang="zh">获取或设置配置名称。</para>
    /// <para lang="en">Gets or sets the configuration name.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI 服务端点。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI endpoint.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    public string Endpoint { get; set; } = string.Empty;

    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI API 密钥。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI API key.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    public string Key { get; set; } = string.Empty;

    /// <summary>
    /// <para lang="zh">获取或设置 Azure OpenAI 部署名称。</para>
    /// <para lang="en">Gets or sets the Azure OpenAI deployment name.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    public string DeploymentName { get; set; } = string.Empty;

    internal void Validate(string section)
    {
        if (string.IsNullOrEmpty(Endpoint))
        {
            throw new InvalidOperationException($"{section}:{nameof(Endpoint)} is null or empty");
        }
        if (string.IsNullOrEmpty(Key))
        {
            throw new InvalidOperationException($"{section}:{nameof(Key)} is null or empty");
        }
        if (string.IsNullOrEmpty(DeploymentName))
        {
            throw new InvalidOperationException($"{section}:{nameof(DeploymentName)} is null or empty");
        }
    }
}
