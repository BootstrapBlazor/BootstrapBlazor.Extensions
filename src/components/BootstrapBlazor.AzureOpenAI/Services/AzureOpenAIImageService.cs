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

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <param name="prompt">
    /// <para lang="zh">图片生成提示词。</para>
    /// <para lang="en">The image generation prompt.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">生成的图片。</para>
    /// <para lang="en">The generated image.</para>
    /// </returns>
    public async Task<AzureOpenAIImage> GenerateImageAsync(string prompt, CancellationToken cancellationToken = default)
    {
        _client ??= CreateClient();
        var response = await _client.GenerateImageAsync(prompt, cancellationToken: cancellationToken);
        return new AzureOpenAIImage
        {
            ImageBytes = response.Value.ImageBytes?.ToArray(),
            ImageUri = response.Value.ImageUri
        };
    }

    private ImageClient CreateClient()
    {
        var option = options.Value.Image;
        ValidateOptions($"{nameof(AzureOpenAIOptions)}:{nameof(AzureOpenAIOptions.Image)}", option);
        return new AzureOpenAIClient(new Uri(option.Endpoint), new ApiKeyCredential(option.Key)).GetImageClient(option.DeploymentName);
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
}
