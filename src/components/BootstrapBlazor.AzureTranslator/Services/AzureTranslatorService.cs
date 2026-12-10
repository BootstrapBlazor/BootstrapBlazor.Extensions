// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Azure;
using Azure.AI.Translation.Text;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure 文本翻译服务实现。</para>
/// <para lang="en">The Azure Text Translation service implementation.</para>
/// </summary>
/// <remarks>
/// <para lang="zh">使用选项监视器和日志记录器构造服务。</para>
/// <para lang="en">Constructs the service using an options monitor and logger.</para>
/// </remarks>
/// <param name="option"><para lang="zh">Azure 文本翻译配置监视器。</para><para lang="en">The Azure Text Translation options monitor.</para></param>
/// <param name="logger"><para lang="zh">日志记录器。</para><para lang="en">The logger.</para></param>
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

    /// <summary>
    /// <para lang="zh">翻译文本。</para>
    /// <para lang="en">Translates text.</para>
    /// </summary>
    /// <param name="targetLanguage"><para lang="zh">目标语言。</para><para lang="en">The target language.</para></param>
    /// <param name="inputText"><para lang="zh">待翻译文本。</para><para lang="en">The text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Azure Translator 的 Key 或 Region 时抛出。</para><para lang="en">Thrown when the Azure Translator Key or Region is not configured.</para></exception>
    public Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, string inputText, string? sourceLanguage = null, CancellationToken cancellationToken = default)
        => TranslateCoreAsync((client, token) => client.TranslateAsync(targetLanguage, inputText, sourceLanguage, token), cancellationToken);

    /// <summary>
    /// <para lang="zh">翻译文本集合。</para>
    /// <para lang="en">Translates a collection of text.</para>
    /// </summary>
    /// <param name="targetLanguage"><para lang="zh">目标语言。</para><para lang="en">The target language.</para></param>
    /// <param name="content"><para lang="zh">待翻译文本集合。</para><para lang="en">The collection of text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Azure Translator 的 Key 或 Region 时抛出。</para><para lang="en">Thrown when the Azure Translator Key or Region is not configured.</para></exception>
    public Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, IEnumerable<string> content, string? sourceLanguage = null, CancellationToken cancellationToken = default)
        => TranslateCoreAsync((client, token) => client.TranslateAsync(targetLanguage, content, sourceLanguage, token), cancellationToken);

    /// <summary>
    /// <para lang="zh">翻译文本集合到多个目标语言。</para>
    /// <para lang="en">Translates a collection of text into multiple target languages.</para>
    /// </summary>
    /// <param name="targetLanguages"><para lang="zh">目标语言集合。</para><para lang="en">The collection of target languages.</para></param>
    /// <param name="content"><para lang="zh">待翻译文本集合。</para><para lang="en">The collection of text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Azure Translator 的 Key 或 Region 时抛出。</para><para lang="en">Thrown when the Azure Translator Key or Region is not configured.</para></exception>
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

    /// <summary>
    /// <para lang="zh">获取 Azure 文本翻译客户端，并校验必需配置。</para>
    /// <para lang="en">Gets an Azure Text Translation client and validates required configuration.</para>
    /// </summary>
    /// <param name="timeout"><para lang="zh">请求超时，单位为毫秒。</para><para lang="en">The request timeout in milliseconds.</para></param>
    /// <returns><para lang="zh">已配置的文本翻译客户端。</para><para lang="en">The configured Text Translation client.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">配置无效时抛出。</para><para lang="en">Thrown when the configuration is invalid.</para></exception>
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
