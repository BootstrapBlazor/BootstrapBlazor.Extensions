// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using OpenAI.Chat;
using OpenAI.Images;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">按模型名称创建 Azure OpenAI 客户端。</para>
/// <para lang="en">Creates Azure OpenAI clients by model name.</para>
/// <para><version>11.0.1</version></para>
/// </summary>
public interface IAzureOpenAIClientFactory
{
    /// <summary>
    /// <para lang="zh">根据提供者名称获取聊天客户端，未指定时使用默认配置。</para>
    /// <para lang="en">Gets a chat client by provider name, or uses the default configuration when omitted.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    /// <param name="providerName">
    /// <para lang="zh">提供者名称。</para>
    /// <para lang="en">The provider name.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天客户端。</para>
    /// <para lang="en">The chat client.</para>
    /// </returns>
    ChatClient GetChatClient(string? providerName = null);

    /// <summary>
    /// <para lang="zh">根据提供者名称获取图像客户端，未指定时使用默认配置。</para>
    /// <para lang="en">Gets an image client by provider name, or uses the default configuration when omitted.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    /// <param name="providerName">
    /// <para lang="zh">提供者名称。</para>
    /// <para lang="en">The provider name.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">图像客户端。</para>
    /// <para lang="en">The image client.</para>
    /// </returns>
    ImageClient GetImageClient(string? providerName = null);
}
