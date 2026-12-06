// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using System.ClientModel;

namespace BootstrapBlazor.Components;

class AzureOpenAIImageService(IOptions<AzureOpenAIOption> options) : IAzureOpenAIImageService
{
    private AzureOpenAIClient? Client { get; set; }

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

        if (string.IsNullOrEmpty(options.Value.Endpoint))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Endpoint)} is null or empty");
        }
        if (string.IsNullOrEmpty(options.Value.Key))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.Key)} is null or empty");
        }
        if (string.IsNullOrEmpty(options.Value.DeploymentName))
        {
            throw new InvalidOperationException($"{nameof(AzureOpenAIOption.DeploymentName)} is null or empty");
        }

        Client ??= new(new Uri(options.Value.Endpoint), new ApiKeyCredential(options.Value.Key));

        var client = Client.GetImageClient(options.Value.DeploymentName);
        var response = await client.GenerateImageAsync(prompt, cancellationToken: cancellationToken);
        return new AzureOpenAIImage
        {
            ImageBytes = response.Value.ImageBytes?.ToArray(),
            ImageUri = response.Value.ImageUri
        };
    }
}
