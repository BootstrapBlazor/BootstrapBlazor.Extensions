// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 配置选项。</para>
/// <para lang="en">Configuration options for Azure OpenAI.</para>
/// <para><version>11.0.3</version></para>
/// </summary>
public class AzureOpenAIOptions
{
    /// <summary>
    /// <para lang="zh">获取或设置聊天服务配置。</para>
    /// <para lang="en">Gets or sets the chat service configuration.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    public AzureOpenAIChatOption Chat { get; set; } = new();

    /// <summary>
    /// <para lang="zh">获取或设置图像服务配置。</para>
    /// <para lang="en">Gets or sets the image service configuration.</para>
    /// <para><version>11.0.3</version></para>
    /// </summary>
    public AzureOpenAIImageOption Image { get; set; } = new();
}
