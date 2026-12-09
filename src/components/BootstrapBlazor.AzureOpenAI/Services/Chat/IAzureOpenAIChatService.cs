// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 聊天服务接口。</para>
/// <para lang="en">The interface for the Azure OpenAI chat service.</para>
/// <para><version>11.0.2</version></para>
/// </summary>
public interface IAzureOpenAIChatService
{
    /// <summary>
    /// <para lang="zh">获取聊天响应消息集合。</para>
    /// <para lang="en">Gets the collection of chat completion messages.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息集合。</para>
    /// <para lang="en">The collection of chat completion messages.</para>
    /// </returns>
    Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">以流的形式获取聊天响应消息。</para>
    /// <para lang="en">Gets chat completion messages as a stream.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <remarks>
    /// <para lang="zh">请求使用开始时的对话历史快照；并发请求不会包含尚未完成的回复。流完成前开始新话题时，该流不会写入新话题的历史。</para>
    /// <para lang="en">The request uses a snapshot of the conversation history at its start; concurrent requests do not include responses that are still in progress. If a new topic is started before the stream completes, the stream is not added to the new topic's history.</para>
    /// </remarks>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息流。</para>
    /// <para lang="en">A stream of chat completion messages.</para>
    /// </returns>
    IAsyncEnumerable<AzureOpenAIChatMessage> GetChatCompletionsStreamingAsync(string context, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">清空当前对话历史并开始新话题。</para>
    /// <para lang="en">Clears the current conversation history and starts a new topic.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <returns>
    /// <para lang="zh">表示异步操作的任务。</para>
    /// <para lang="en">A task representing the asynchronous operation.</para>
    /// </returns>
    Task CreateNewTopic();
}
