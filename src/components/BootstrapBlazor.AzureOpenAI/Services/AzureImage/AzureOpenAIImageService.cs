// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using OpenAI.Images;
using System.ClientModel;

namespace BootstrapBlazor.Components;

class AzureOpenAIImageService(IOptions<AzureOpenAIOptions> options) : IAzureOpenAIImageService
{
    private ImageClient? _client;

    public Task<AzureOpenAIImage> GenerateImageAsync(string prompt, CancellationToken cancellationToken = default)
    {
        var option = options.Value.AzureImage;
        option.Validate($"{nameof(AzureOpenAIOptions)}:{nameof(AzureOpenAIOptions.AzureImage)}");

        return GenerateAzureOpenAIImageAsync(option, prompt, cancellationToken);
    }

    private async Task<AzureOpenAIImage> GenerateAzureOpenAIImageAsync(AzureOpenAIOption option, string prompt, CancellationToken cancellationToken = default)
    {
        _client ??= new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetImageClient(option.DeploymentName);
        var response = await _client.GenerateImageAsync(prompt, cancellationToken: cancellationToken);
        return new AzureOpenAIImage
        {
            ImageBytes = response.Value.ImageBytes?.ToArray(),
            ImageUri = response.Value.ImageUri
        };
    }
}
