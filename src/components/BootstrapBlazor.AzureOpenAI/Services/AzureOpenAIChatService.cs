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

    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        _client ??= CreateClient();
        var completion = await _client.CompleteChatAsync([new UserChatMessage(context)], null, cancellationToken);
        return completion.Value.Content.Select(x => new AzureOpenAIChatMessage()
        {
            Content = x.Text
        });
    }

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
        option.Validate($"{nameof(AzureOpenAIOptions)}:{nameof(AzureOpenAIOptions.Chat)}");
        return new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetChatClient(option.DeploymentName);
    }

    public Task CreateNewTopic()
    {
        return Task.CompletedTask;
    }
}
