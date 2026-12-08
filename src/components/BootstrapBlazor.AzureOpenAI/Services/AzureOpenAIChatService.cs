// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using OpenAI.Chat;
using System.ClientModel;
using System.Runtime.CompilerServices;

namespace BootstrapBlazor.Components;

class AzureOpenAIChatService(IOptions<AzureOpenAIOptions> options) : IAzureOpenAIChatService
{
    private ChatClient? _client;

    /// <summary>
    /// <inheritdoc/>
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
    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        _client ??= CreateClient();
        var completion = await _client.CompleteChatAsync([new UserChatMessage(context)], null, cancellationToken);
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
        _client ??= CreateClient();
        await foreach (var chatUpdate in _client.CompleteChatStreamingAsync([new UserChatMessage(context)], null, cancellationToken))
        {
            foreach (var partText in chatUpdate.ContentUpdate)
            {
                yield return new AzureOpenAIChatMessage
                {
                    Role = ChatRole.Assistant,
                    Content = partText.Text
                };
            }
        }
    }

    private ChatClient CreateClient()
    {
        var option = options.Value.Chat;
        ValidateOptions($"{nameof(AzureOpenAIOptions)}:{nameof(AzureOpenAIOptions.Chat)}", option);
        return new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetChatClient(option.DeploymentName);
    }

    private static void ValidateOptions(string section, AzureOpenAIOption option)
    {
        if (string.IsNullOrEmpty(option.Endpoint))
        {
            throw new InvalidOperationException($"{section}:{nameof(AzureOpenAIOption.Endpoint)} is null or empty");
        }
        if (string.IsNullOrEmpty(option.Key))
        {
            throw new InvalidOperationException($"{section}:{nameof(AzureOpenAIOption.Key)} is null or empty");
        }
        if (string.IsNullOrEmpty(option.DeploymentName))
        {
            throw new InvalidOperationException($"{section}:{nameof(AzureOpenAIOption.DeploymentName)} is null or empty");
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
