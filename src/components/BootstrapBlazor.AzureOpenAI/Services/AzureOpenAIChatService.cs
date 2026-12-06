// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using OpenAI.Chat;
using System.ClientModel;
using System.Runtime.CompilerServices;
using System.Text;

namespace BootstrapBlazor.Components;

class AzureOpenAIChatService : IAzureOpenAIChatService
{
    public AzureOpenAIOption _option;

    private AzureOpenAIClient _client;

    public AzureOpenAIChatService(IOptions<AzureOpenAIOption> option)
    {
        _option = option.Value;
        _client = new AzureOpenAIClient(new Uri(_option.Endpoint), new ApiKeyCredential(_option.Key));
    }

    public void SetOption(AzureOpenAIOption option)
    {
        ValidateOptions(option);

        _option = option;
        _client = new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key));
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="option">
    /// <para lang="zh">本次请求使用的 Azure OpenAI 配置；未提供时使用服务注册的配置。</para>
    /// <para lang="en">Azure OpenAI configuration for this request; uses the registered service configuration when omitted.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息集合。</para>
    /// <para lang="en">The collection of chat completion messages.</para>
    /// </returns>
    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        var chatClient = _client.GetChatClient(_option.DeploymentName);
        var completion = await chatClient.CompleteChatAsync([new UserChatMessage(context)], null, cancellationToken);
        return completion.Value.Content.Select(x => new AzureOpenAIChatMessage()
        {
            Content = x.Text
        });
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="option">
    /// <para lang="zh">本次请求使用的 Azure OpenAI 配置；未提供时使用服务注册的配置。</para>
    /// <para lang="en">Azure OpenAI configuration for this request; uses the registered service configuration when omitted.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息流。</para>
    /// <para lang="en">A stream of chat completion messages.</para>
    /// </returns>
    public async IAsyncEnumerable<AzureOpenAIChatMessage> GetChatCompletionsStreamingAsync(string context, [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        var chatClient = _client.GetChatClient(_option.DeploymentName);
        var content = new StringBuilder();
        await foreach (var chatUpdate in chatClient.CompleteChatStreamingAsync([new UserChatMessage(context)], null, cancellationToken))
        {
            foreach (var partText in chatUpdate.ContentUpdate)
            {
                content.Append(partText.Text);
                yield return new AzureOpenAIChatMessage
                {
                    Role = ChatRole.Assistant,
                    Content = partText.Text
                };
            }
        }
    }

    private static void ValidateOptions(AzureOpenAIOption option)
    {
        if (string.IsNullOrEmpty(option.Endpoint))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Endpoint)} is null or empty");
        }
        if (string.IsNullOrEmpty(option.Key))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Key)} is null or empty");
        }
        if (string.IsNullOrEmpty(option.DeploymentName))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.DeploymentName)} is null or empty");
        }
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <remarks>
    /// <para lang="zh">当前实现不维护话题状态。</para>
    /// <para lang="en">The current implementation does not maintain topic state.</para>
    /// </remarks>
    /// <returns>
    /// <para lang="zh">表示异步操作的任务。</para>
    /// <para lang="en">A task representing the asynchronous operation.</para>
    /// </returns>
    public Task CreateNewTopic()
    {
        return Task.CompletedTask;
    }
}
