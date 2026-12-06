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
    private AzureOpenAIOption Options { get; set; }

    private AzureOpenAIClient? Client { get; set; }

    /// <summary>
    /// <para lang="zh">初始化 Azure OpenAI 聊天服务。</para>
    /// <para lang="en">Initializes the Azure OpenAI chat service.</para>
    /// </summary>
    /// <param name="options">
    /// <para lang="zh">Azure OpenAI 配置选项。</para>
    /// <para lang="en">The Azure OpenAI configuration options.</para>
    /// </param>
    public AzureOpenAIChatService(IOptions<AzureOpenAIOption> options)
    {
        Options = options.Value;

        if (string.IsNullOrEmpty(Options.Endpoint))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Endpoint)} is null or empty");
        }
        if (string.IsNullOrEmpty(Options.Key))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Key)} is null or empty");
        }
        if (string.IsNullOrEmpty(Options.DeploymentName))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.DeploymentName)} is null or empty");
        }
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
    /// <para lang="zh">聊天响应消息集合。</para>
    /// <para lang="en">The collection of chat completion messages.</para>
    /// </returns>
    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        Client ??= new(new Uri(Options.Endpoint), new ApiKeyCredential(Options.Key));

        var client = Client.GetChatClient(Options.DeploymentName);
        var completion = await client.CompleteChatAsync([new UserChatMessage(context)], null, cancellationToken);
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
        Client ??= new(new Uri(Options.Endpoint), new ApiKeyCredential(Options.Key));

        var client = Client.GetChatClient(Options.DeploymentName);
        var content = new StringBuilder();
        await foreach (var chatUpdate in client.CompleteChatStreamingAsync([new UserChatMessage(context)], null, cancellationToken))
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
