// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Options;
using System.Globalization;
using System.Text.Json;

namespace BootstrapBlazor.Components;

sealed class BaiduSynthesisClient(IOptionsMonitor<BaiduSpeechOption> options, IHttpClientFactory factory) : IDisposable
{
    private readonly SemaphoreSlim _refresh = new(1, 1);
    private BaiduSpeechAccessToken? _token;

    public async Task<byte[]> SynthesizeAsync(string text, CancellationToken cancellationToken)
    {
        var option = options.CurrentValue;
        option.ValidateApiKey();
        if (string.IsNullOrWhiteSpace(option.SecretKey))
        {
            throw new InvalidOperationException("Baidu speech synthesis requires a SecretKey.");
        }
        if (option.Speed is < 0 or > 15)
        {
            throw new InvalidOperationException("Baidu speech synthesis Speed must be between 0 and 15.");
        }

        using var client = factory.CreateClient();
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        if (option.Timeout > 0) timeout.CancelAfter(option.Timeout);
        try
        {
            var token = await GetTokenAsync(client, option.ApiKey, option.SecretKey, timeout.Token);
            using var content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                // Baidu requires two URL encoding passes for tex and uses zh for mixed Chinese and English.
                ["tex"] = Uri.EscapeDataString(text),
                ["lan"] = "zh",
                ["tok"] = token.Value,
                ["cuid"] = BaiduSpeechOption.ClientId,
                ["ctp"] = "1",
                ["spd"] = option.Speed.ToString(CultureInfo.InvariantCulture),
                ["aue"] = "3"
            });
            using var response = await client.PostAsync("https://tsn.baidu.com/text2audio", content, timeout.Token);
            response.EnsureSuccessStatusCode();
            var data = await response.Content.ReadAsByteArrayAsync(timeout.Token);
            if (response.Content.Headers.ContentType?.MediaType is "audio/mp3" or "audio/mpeg" && data.Length > 0)
            {
                return data;
            }

            if (data.Length == 0) throw new InvalidDataException("Baidu speech synthesis returned no audio.");
            using var error = JsonDocument.Parse(data);
            if (!error.RootElement.TryGetProperty("err_no", out var number) || !number.TryGetInt32(out var code))
            {
                throw new InvalidDataException("Invalid Baidu speech synthesis response.");
            }
            if (code == 502) Interlocked.CompareExchange(ref _token, null, token);
            throw new InvalidDataException($"Baidu speech synthesis failed (code {code}).");
        }
        catch (OperationCanceledException ex) when (!cancellationToken.IsCancellationRequested)
        {
            throw new TimeoutException("Baidu speech synthesis timed out.", ex);
        }
    }

    private async Task<BaiduSpeechAccessToken> GetTokenAsync(HttpClient client, string key, string secret, CancellationToken cancellationToken)
    {
        await _refresh.WaitAsync(cancellationToken);
        try
        {
            var now = DateTimeOffset.UtcNow;
            var token = _token;
            if (token is not null && token.Key == key && token.Secret == secret && token.Expires > now.AddMinutes(1))
            {
                return token;
            }

            using var content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["grant_type"] = "client_credentials",
                ["client_id"] = key,
                ["client_secret"] = secret
            });
            using var response = await client.PostAsync("https://aip.baidubce.com/oauth/2.0/token", content, cancellationToken);
            response.EnsureSuccessStatusCode();
            using var result = JsonDocument.Parse(await response.Content.ReadAsByteArrayAsync(cancellationToken));
            var root = result.RootElement;
            if (!root.TryGetProperty("access_token", out var value) || string.IsNullOrWhiteSpace(value.GetString()) ||
                !root.TryGetProperty("expires_in", out var expires) || !expires.TryGetInt32(out var seconds) || seconds <= 0)
            {
                throw new InvalidDataException("Baidu speech authentication returned no valid access token.");
            }
            return _token = new BaiduSpeechAccessToken(key, secret, value.GetString()!, now.AddSeconds(seconds));
        }
        finally
        {
            _refresh.Release();
        }
    }

    public void Dispose() => _refresh.Dispose();
}
