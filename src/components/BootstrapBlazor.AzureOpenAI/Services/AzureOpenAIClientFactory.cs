// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.OpenAI;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Options;
using OpenAI.Chat;
using OpenAI.Images;
using System.ClientModel;

namespace BootstrapBlazor.Components;

class AzureOpenAIClientFactory(IOptions<AzureOpenAIOption> options, IConfiguration configuration) : IAzureOpenAIClientFactory
{
    public ChatClient GetChatClient(string? providerName = null)
    {
        var (client, deploymentName) = CreateClient(GetOption(providerName));
        return client.GetChatClient(deploymentName);
    }

    public ImageClient GetImageClient(string? providerName = null)
    {
        var (client, deploymentName) = CreateClient(GetOption(providerName));
        return client.GetImageClient(deploymentName);
    }

    private AzureOpenAIOption GetOption(string? providerName)
    {
        var providers = configuration.GetSection("AzureOpenAIProviders").Get<List<AzureOpenAIProviders>>() ?? [];
        var names = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var provider in providers)
        {
            if (string.IsNullOrWhiteSpace(provider.Name))
            {
                throw new InvalidOperationException("Azure OpenAI provider name is null or empty.");
            }
            if (!names.Add(provider.Name))
            {
                throw new InvalidOperationException($"Azure OpenAI provider '{provider.Name}' is configured more than once.");
            }
        }

        if (providerName is null)
        {
            return providers.Count > 0 ? providers[0].Option : options.Value;
        }

        var selected = providers.FirstOrDefault(p => string.Equals(p.Name, providerName, StringComparison.OrdinalIgnoreCase));
        if (selected is null)
        {
            throw new InvalidOperationException($"Azure OpenAI provider '{providerName}' is not configured.");
        }
        return selected.Option;
    }

    private static (AzureOpenAIClient Client, string DeploymentName) CreateClient(AzureOpenAIOption option)
    {
        ArgumentNullException.ThrowIfNull(option);

        if (string.IsNullOrWhiteSpace(option.Endpoint))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Endpoint)} is null or empty");
        }
        if (string.IsNullOrWhiteSpace(option.Key))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Key)} is null or empty");
        }
        if (string.IsNullOrWhiteSpace(option.DeploymentName))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.DeploymentName)} is null or empty");
        }

        return (new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)), option.DeploymentName);
    }
}
