// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using System.Security.Cryptography;
using System.Text;

namespace BootstrapBlazor.Components;

internal sealed class SpeechTokenProvider
{
    private readonly string _subscriptionKey;
    private readonly HttpClient _client;
    private readonly IMemoryCache _cache;
    private readonly Uri _tokenEndpoint;
    private readonly string _cacheKey;

    public SpeechTokenProvider(AzureSpeechOption speechOption, IHttpClientFactory factory, IMemoryCache cache)
    {
        var subscriptionKey = speechOption.Key;
        if (string.IsNullOrWhiteSpace(subscriptionKey))
        {
            throw new InvalidOperationException("Azure Speech Key must be configured.");
        }

        if (string.IsNullOrWhiteSpace(speechOption.EndPoint)
            || !Uri.TryCreate(speechOption.EndPoint, UriKind.Absolute, out var endpoint)
            || endpoint.Scheme != Uri.UriSchemeHttps)
        {
            throw new InvalidOperationException("Azure Speech EndPoint must be an absolute HTTPS URL.");
        }

        _subscriptionKey = subscriptionKey;
        _cache = cache;
        _client = factory.CreateClient();
        if (speechOption.Timeout > 0)
        {
            _client.Timeout = TimeSpan.FromMilliseconds(speechOption.Timeout);
        }

        var endpointBase = new Uri(endpoint.GetLeftPart(UriPartial.Path).TrimEnd('/') + "/", UriKind.Absolute);
        _tokenEndpoint = new Uri(endpointBase, "sts/v1.0/issueToken");
        var cacheIdentity = Encoding.UTF8.GetBytes($"{endpointBase.AbsoluteUri}\n{_subscriptionKey}");
        _cacheKey = $"{nameof(SpeechTokenProvider)}:{Convert.ToHexString(SHA256.HashData(cacheIdentity))}";
    }

    public Task<string> GetTokenAsync(CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return _cache.GetOrCreateAsync(_cacheKey, async entry =>
        {
            var token = await GetFreshTokenAsync(cancellationToken);
            entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(9);
            return token;
        })!;
    }

    public async Task<string> GetFreshTokenAsync(CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        using var request = new HttpRequestMessage(HttpMethod.Post, _tokenEndpoint)
        {
            Content = new FormUrlEncodedContent([])
        };
        request.Headers.Add("Ocp-Apim-Subscription-Key", _subscriptionKey);

        using var response = await _client.SendAsync(request, cancellationToken);
        response.EnsureSuccessStatusCode();

        var token = await response.Content.ReadAsStringAsync(cancellationToken);
        if (string.IsNullOrWhiteSpace(token))
        {
            throw new InvalidOperationException("Azure Speech returned an empty authorization token.");
        }
        return token;
    }
}
