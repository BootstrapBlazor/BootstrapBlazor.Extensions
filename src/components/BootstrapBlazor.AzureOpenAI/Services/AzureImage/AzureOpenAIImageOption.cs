// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 图像服务配置选项。</para>
/// <para lang="en">Configuration options for the Azure OpenAI image service.</para>
/// <para><version>11.0.4</version></para>
/// </summary>
public class AzureOpenAIImageOption : AzureOpenAIChatOption
{
    /// <summary>
    /// <para lang="zh">获取或设置图像服务提供方。</para>
    /// <para lang="en">Gets or sets the image service provider.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    public AzureOpenAIImageProvider ImageProvider { get; set; } = AzureOpenAIImageProvider.AzureOpenAI;
}
