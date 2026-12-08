// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Options;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace BootstrapBlazor.Components;

class AzureMaiImageService(IOptions<AzureOpenAIOptions> options, IHttpClientFactory httpClientFactory) : IAzureMaiImageService
{
    public Task<AzureOpenAIImage> GenerateImageAsync(string prompt, CancellationToken cancellationToken = default)
    {
        var option = options.Value.MaiImage;
        option.Validate($"{nameof(AzureOpenAIOptions)}:{nameof(AzureOpenAIOptions.MaiImage)}");
        return GenerateImageAsync(option, httpClientFactory, prompt, cancellationToken);
    }

    internal static async Task<AzureOpenAIImage> GenerateImageAsync(AzureOpenAIOption option, IHttpClientFactory httpClientFactory, string prompt, CancellationToken cancellationToken)
    {
        using var httpClient = httpClientFactory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, new Uri($"{option.Endpoint}"))
        {
            Content = new StringContent(JsonSerializer.Serialize(new { model = option.DeploymentName, prompt }), Encoding.UTF8, "application/json")
        };
        request.Headers.Add("api-key", option.Key);

        using var response = await httpClient.SendAsync(request, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            var content = await response.Content.ReadAsStringAsync(cancellationToken);
            throw new HttpRequestException($"MAI image generation request failed with status code {(int)response.StatusCode} ({response.StatusCode}): {content}");
        }

        var result = await response.Content.ReadFromJsonAsync<MaiImageGenerationResponse>(cancellationToken: cancellationToken);
        var image = result?.Data?.FirstOrDefault()?.B64Json;
        if (!string.IsNullOrEmpty(image))
        {
            return new AzureOpenAIImage
            {
                ImageBytes = Convert.FromBase64String(image)
            };
        }
        throw new InvalidOperationException("The MAI image generation response does not contain image data.");
    }

    private sealed class MaiImageGenerationResponse
    {
        [JsonPropertyName("data")]
        public List<MaiImageGenerationData>? Data { get; set; }
    }

    private sealed class MaiImageGenerationData
    {
        [JsonPropertyName("b64_json")]
        public string? B64Json { get; set; }
    }
}
