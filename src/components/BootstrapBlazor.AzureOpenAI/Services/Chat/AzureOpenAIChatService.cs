// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Azure.AI.OpenAI;
using OpenAI.Chat;
using System.ClientModel;
using System.Runtime.CompilerServices;
using System.Text;

namespace BootstrapBlazor.Components;

class AzureOpenAIChatService(AzureOpenAIOption option) : IAzureOpenAIChatService
{
    private ChatClient? _client;
    private readonly List<ChatMessage> _messages = [];
    private readonly object _conversationLock = new();
    private long _topicVersion;

    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        var userMessage = new UserChatMessage(context);
        var (client, messages, topicVersion) = StartTurn(userMessage);
        var completion = await client.CompleteChatAsync(messages, null, cancellationToken);
        var response = completion.Value;
        var result = response.Content.Select(static x => new AzureOpenAIChatMessage
        {
            Role = ChatRole.Assistant,
            Content = x.Text
        }).ToArray();

        cancellationToken.ThrowIfCancellationRequested();
        SaveTurn(topicVersion, userMessage, new AssistantChatMessage(response));
        return result;
    }

    public async IAsyncEnumerable<AzureOpenAIChatMessage> GetChatCompletionsStreamingAsync(string context, [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        var userMessage = new UserChatMessage(context);
        var (client, messages, topicVersion) = StartTurn(userMessage);
        var response = new StringBuilder();

        await foreach (var chatUpdate in client.CompleteChatStreamingAsync(messages, null, cancellationToken))
        {
            foreach (var partText in chatUpdate.ContentUpdate)
            {
                response.Append(partText.Text);
                yield return new AzureOpenAIChatMessage
                {
                    Role = ChatRole.Assistant,
                    Content = partText.Text
                };
            }
        }

        cancellationToken.ThrowIfCancellationRequested();
        SaveTurn(topicVersion, userMessage, new AssistantChatMessage(response.ToString()));
    }

    private (ChatClient Client, List<ChatMessage> Messages, long TopicVersion) StartTurn(UserChatMessage userMessage)
    {
        lock (_conversationLock)
        {
            var client = _client ??= CreateClient();
            var messages = new List<ChatMessage>(_messages) { userMessage };
            return (client, messages, _topicVersion);
        }
    }

    private void SaveTurn(long topicVersion, UserChatMessage userMessage, AssistantChatMessage assistantMessage)
    {
        lock (_conversationLock)
        {
            if (topicVersion == _topicVersion)
            {
                _messages.Add(userMessage);
                _messages.Add(assistantMessage);
            }
        }
    }

    private ChatClient CreateClient()
    {
        option.Validate($"{nameof(AzureOpenAIOptions)}:{option.Name}");
        return new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetChatClient(option.DeploymentName);
    }

    public Task CreateNewTopic()
    {
        lock (_conversationLock)
        {
            _messages.Clear();
            _topicVersion++;
        }

        return Task.CompletedTask;
    }
}
