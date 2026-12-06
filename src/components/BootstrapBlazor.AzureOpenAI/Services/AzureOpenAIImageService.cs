// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using System.ClientModel;

namespace BootstrapBlazor.Components;

class AzureOpenAIImageService : IAzureOpenAIImageService
{
    public AzureOpenAIOption _option;

    private AzureOpenAIClient _client;

    public AzureOpenAIImageService(IOptions<AzureOpenAIOption> option)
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
        var imageClient = _client.GetImageClient(_option.DeploymentName);
        var response = await imageClient.GenerateImageAsync(prompt, cancellationToken: cancellationToken);
        return new AzureOpenAIImage
        {
            ImageBytes = response.Value.ImageBytes?.ToArray(),
            ImageUri = response.Value.ImageUri
        };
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
}
