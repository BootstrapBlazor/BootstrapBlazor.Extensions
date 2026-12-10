// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Azure;
using Azure.AI.Translation.Text;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace BootstrapBlazor.Components;

class AzureTranslatorService(IOptionsMonitor<AzureTranslatorOption> option, ILogger<AzureTranslatorService> logger) : IAzureTranslatorService
{
#if NET9_0_OR_GREATER
    private readonly Lock _clientLock = new();
#else
    private readonly object _clientLock = new();
#endif

    private TextTranslationClient? _client;
    private string? _clientKey;
    private string? _clientRegion;

    public Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, string inputText, string? sourceLanguage = null, CancellationToken cancellationToken = default)
        => TranslateCoreAsync((client, token) => client.TranslateAsync(targetLanguage, inputText, sourceLanguage, token), cancellationToken);

    public Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, IEnumerable<string> content, string? sourceLanguage = null, CancellationToken cancellationToken = default)
        => TranslateCoreAsync((client, token) => client.TranslateAsync(targetLanguage, content, sourceLanguage, token), cancellationToken);

    public Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(IEnumerable<string> targetLanguages, IEnumerable<string> content, string? sourceLanguage = null, CancellationToken cancellationToken = default)
        => TranslateCoreAsync((client, token) =>
        {
#if NET6_0 || NET7_0
            return client.TranslateAsync(targetLanguages, content, sourceLanguage: sourceLanguage, cancellationToken: token);
#else
            var targets = targetLanguages.Select(language => new TranslationTarget(language)).ToArray();
            var inputs = content.Select(text => new TranslateInputItem(text, targets, language: sourceLanguage));
            return client.TranslateAsync(inputs, token);
#endif
        }, cancellationToken);

    private async Task<IReadOnlyList<TranslatedTextItem>> TranslateCoreAsync(
        Func<TextTranslationClient, CancellationToken, Task<Response<IReadOnlyList<TranslatedTextItem>>>> translate,
        CancellationToken cancellationToken)
    {
        var client = CreateClient(out var timeout);
        using var timeoutSource = timeout > 0 ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken) : null;
        timeoutSource?.CancelAfter(timeout);
        try
        {
            var response = await translate(client, timeoutSource?.Token ?? cancellationToken);
            return response.Value;
        }
        catch (RequestFailedException ex)
        {
            logger.LogError(ex, "TranslateAsync request failed with status {Status}", ex.Status);
            throw;
        }
        catch (OperationCanceledException ex) when (timeoutSource?.IsCancellationRequested == true && !cancellationToken.IsCancellationRequested)
        {
            throw new TimeoutException("Azure Translator request timed out.", ex);
        }
    }

    private TextTranslationClient CreateClient(out int timeout)
    {
        lock (_clientLock)
        {
            var op = option.CurrentValue;
            var key = op.Key;
            var region = op.Region;
            timeout = op.Timeout;
            if (string.IsNullOrWhiteSpace(key))
            {
                throw new InvalidOperationException("Azure Translator Key is not configured.");
            }
            if (string.IsNullOrWhiteSpace(region))
            {
                throw new InvalidOperationException("Azure Translator Location/Region is not configured.");
            }
            if (timeout < 0)
            {
                throw new InvalidOperationException("Azure Translator Timeout cannot be negative.");
            }

            if (_client is null || _clientKey != key || _clientRegion != region)
            {
                _client = new TextTranslationClient(new AzureKeyCredential(key), region);
                _clientKey = key;
                _clientRegion = region;
            }

            return _client;
        }
    }
}
