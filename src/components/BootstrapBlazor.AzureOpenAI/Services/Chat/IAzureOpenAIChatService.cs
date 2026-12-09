// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 聊天服务接口。</para>
/// <para lang="en">The interface for the Azure OpenAI chat service.</para>
/// <para><version>11.1.0</version></para>
/// </summary>
public interface IAzureOpenAIChatService
{
    /// <summary>
    /// <para lang="zh">获取聊天响应消息集合。</para>
    /// <para lang="en">Gets the collection of chat completion messages.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <remarks>
    /// <para lang="zh">使用请求开始时的历史快照，不包含仍在进行的请求。</para>
    /// <para lang="en">Uses a snapshot of the history when the request starts, excluding requests still in progress.</para>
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
    /// <para lang="zh">聊天响应消息集合。</para>
    /// <para lang="en">The collection of chat completion messages.</para>
    /// </returns>
    Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">以流的形式获取聊天响应消息。</para>
    /// <para lang="en">Gets chat completion messages as a stream.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <remarks>
    /// <para lang="zh">使用开始枚举时的历史快照。只有完整枚举且话题未切换时，本轮请求和回复才会写入历史。</para>
    /// <para lang="en">Uses a snapshot of the history when enumeration starts. This turn is added to the history only if enumeration completes and the topic has not changed.</para>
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
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <remarks>
    /// <para lang="zh">不等待或取消正在进行的请求；其结果不会写入新话题的历史。</para>
    /// <para lang="en">Does not wait for or cancel in-flight requests; their results are not added to the new topic's history.</para>
    /// </remarks>
    /// <returns>
    /// <para lang="zh">表示异步操作的任务。</para>
    /// <para lang="en">A task representing the asynchronous operation.</para>
    /// </returns>
    Task CreateNewTopic();
}
