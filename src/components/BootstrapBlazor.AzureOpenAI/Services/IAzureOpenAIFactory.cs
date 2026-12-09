// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">根据配置名称创建 Azure OpenAI 服务。</para>
/// <para lang="en">Creates Azure OpenAI services by configuration name.</para>
/// <para><version>11.1.0</version></para>
/// </summary>
public interface IAzureOpenAIFactory
{
    /// <summary>
    /// <para lang="zh">创建聊天服务。</para>
    /// <para lang="en">Creates a chat service.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="name">
    /// <para lang="zh">配置项的名称。</para>
    /// <para lang="en">The configuration name.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">创建的聊天服务。</para>
    /// <para lang="en">The created chat service.</para>
    /// </returns>
    /// <exception cref="ArgumentException"><para lang="zh">当 <paramref name="name"/> 为 null 或空白时抛出。</para><para lang="en">Thrown when <paramref name="name"/> is null or whitespace.</para></exception>
    /// <exception cref="InvalidOperationException"><para lang="zh">当未找到与 <paramref name="name"/> 匹配的配置项时抛出。</para><para lang="en">Thrown when no configuration matches <paramref name="name"/>.</para></exception>
    IAzureOpenAIChatService CreateChatService(string name);

    /// <summary>
    /// <para lang="zh">创建图像服务。</para>
    /// <para lang="en">Creates an image service.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="name">
    /// <para lang="zh">配置项的名称。</para>
    /// <para lang="en">The configuration name.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">创建的图像服务。</para>
    /// <para lang="en">The created image service.</para>
    /// </returns>
    /// <exception cref="ArgumentException"><para lang="zh">当 <paramref name="name"/> 为 null 或空白时抛出。</para><para lang="en">Thrown when <paramref name="name"/> is null or whitespace.</para></exception>
    /// <exception cref="InvalidOperationException"><para lang="zh">当未找到与 <paramref name="name"/> 匹配的配置项时抛出。</para><para lang="en">Thrown when no configuration matches <paramref name="name"/>.</para></exception>
    IAzureOpenAIImageService CreateImageService(string name);

    /// <summary>
    /// <para lang="zh">创建 MAI 图像服务。</para>
    /// <para lang="en">Creates a MAI image service.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="name">
    /// <para lang="zh">配置项的名称。</para>
    /// <para lang="en">The configuration name.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">创建的 MAI 图像服务。</para>
    /// <para lang="en">The created MAI image service.</para>
    /// </returns>
    /// <exception cref="ArgumentException"><para lang="zh">当 <paramref name="name"/> 为 null 或空白时抛出。</para><para lang="en">Thrown when <paramref name="name"/> is null or whitespace.</para></exception>
    /// <exception cref="InvalidOperationException"><para lang="zh">当未找到与 <paramref name="name"/> 匹配的配置项时抛出。</para><para lang="en">Thrown when no configuration matches <paramref name="name"/>.</para></exception>
    IAzureMaiImageService CreateMaiImageService(string name);
}
