// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Options;

namespace BootstrapBlazor.Components;

class AzureOpenAIFactory(IOptions<AzureOpenAIOptions> options, IHttpClientFactory httpClientFactory) : IAzureOpenAIFactory
{
    public IAzureOpenAIChatService CreateChatService(string name)
    {
        return new AzureOpenAIChatService(GetOption(name));
    }

    public IAzureOpenAIImageService CreateImageService(string name)
    {
        return new AzureOpenAIImageService(GetOption(name));
    }

    public IAzureMaiImageService CreateMaiImageService(string name)
    {
        return new AzureMaiImageService(GetOption(name), httpClientFactory);
    }

    private AzureOpenAIOption GetOption(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("The configuration name cannot be null or whitespace.", nameof(name));
        }

        var option = options.Value.FirstOrDefault(option => string.Equals(option.Name, name, StringComparison.Ordinal))
            ?? throw new InvalidOperationException($"No Azure OpenAI configuration with Name '{name}' was found.");
        return option;
    }
}
