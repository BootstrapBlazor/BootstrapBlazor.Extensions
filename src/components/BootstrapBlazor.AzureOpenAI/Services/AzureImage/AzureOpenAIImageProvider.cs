// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">图像服务提供方。</para>
/// <para lang="en">The image service provider.</para>
/// <para><version>11.0.4</version></para>
/// </summary>
public enum AzureOpenAIImageProvider
{
    /// <summary>
    /// <para lang="zh">Azure OpenAI 图像模型，如 DALL-E、gpt-image 系列。</para>
    /// <para lang="en">Azure OpenAI image models such as DALL-E and gpt-image.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    AzureOpenAI = 0,

    /// <summary>
    /// <para lang="zh">Microsoft Foundry 中的 MAI 图像模型，使用 <c>/mai/v1/images/generations</c> 接口。</para>
    /// <para lang="en">MAI image models in Microsoft Foundry, which use the <c>/mai/v1/images/generations</c> API.</para>
    /// <para><version>11.0.4</version></para>
    /// </summary>
    MaiImage = 1
}
