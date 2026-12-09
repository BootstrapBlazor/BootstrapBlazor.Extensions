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
    private readonly SemaphoreSlim _conversationLock = new(1, 1);
    private long _topicVersion;

    public async Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default)
    {
        await _conversationLock.WaitAsync(cancellationToken);
        try
        {
            _client ??= CreateClient();
            var userMessage = new UserChatMessage(context);
            var messages = new List<ChatMessage>(_messages) { userMessage };
            var completion = await _client.CompleteChatAsync(messages, null, cancellationToken);
            var response = completion.Value;
            var result = response.Content.Select(x => new AzureOpenAIChatMessage
            {
                Role = ChatRole.Assistant,
                Content = x.Text
            }).ToArray();

            _messages.Add(userMessage);
            _messages.Add(new AssistantChatMessage(response));

            return result;
        }
        finally
        {
            _conversationLock.Release();
        }
    }

    public async IAsyncEnumerable<AzureOpenAIChatMessage> GetChatCompletionsStreamingAsync(string context, [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        ChatClient client;
        List<ChatMessage> messages;
        long topicVersion;
        var userMessage = new UserChatMessage(context);

        await _conversationLock.WaitAsync(cancellationToken);
        try
        {
            client = _client ??= CreateClient();
            messages = new List<ChatMessage>(_messages) { userMessage };
            topicVersion = _topicVersion;
        }
        finally
        {
            _conversationLock.Release();
        }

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

        await _conversationLock.WaitAsync(cancellationToken);
        try
        {
            if (topicVersion == _topicVersion)
            {
                _messages.Add(userMessage);
                _messages.Add(new AssistantChatMessage(response.ToString()));
            }
        }
        finally
        {
            _conversationLock.Release();
        }
    }

    private ChatClient CreateClient()
    {
        option.Validate($"{nameof(AzureOpenAIOptions)}:{option.Name}");
        return new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetChatClient(option.DeploymentName);
    }

    public async Task CreateNewTopic()
    {
        await _conversationLock.WaitAsync();
        try
        {
            _messages.Clear();
            _topicVersion++;
        }
        finally
        {
            _conversationLock.Release();
        }
    }
}
