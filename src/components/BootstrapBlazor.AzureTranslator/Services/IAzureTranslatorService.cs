// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.Translation.Text;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure 文本翻译服务接口。</para>
/// <para lang="en">The Azure Text Translation service interface.</para>
/// </summary>
/// <remarks>
/// <para lang="zh">请求失败时传播 Azure 请求异常；超时时抛出 <see cref="TimeoutException"/>，调用方取消时传播取消异常。负超时配置无效。</para>
/// <para lang="en">Azure request failures are propagated; a timeout throws <see cref="TimeoutException"/> and caller cancellation propagates a cancellation exception. Negative timeout values are invalid.</para>
/// </remarks>
public interface IAzureTranslatorService
{
    /// <summary>
    /// <para lang="zh">翻译文本。</para>
    /// <para lang="en">Translates text.</para>
    /// </summary>
    /// <param name="targetLanguage"><para lang="zh">目标语言。</para><para lang="en">The target language.</para></param>
    /// <param name="inputText"><para lang="zh">待翻译文本。</para><para lang="en">The text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Key 或 Region，或超时值为负数时抛出。</para><para lang="en">Thrown when Key or Region is not configured, or the timeout is negative.</para></exception>
    /// <exception cref="Azure.RequestFailedException"><para lang="zh">Azure 翻译请求失败时抛出。</para><para lang="en">Thrown when the Azure translation request fails.</para></exception>
    /// <exception cref="TimeoutException"><para lang="zh">请求超过配置的总超时时抛出。</para><para lang="en">Thrown when the request exceeds the configured overall timeout.</para></exception>
    /// <exception cref="OperationCanceledException"><para lang="zh">调用方取消请求时抛出。</para><para lang="en">Thrown when the caller cancels the request.</para></exception>
    Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, string inputText, string? sourceLanguage = null, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">翻译文本集合。</para>
    /// <para lang="en">Translates a collection of text.</para>
    /// </summary>
    /// <param name="targetLanguage"><para lang="zh">目标语言。</para><para lang="en">The target language.</para></param>
    /// <param name="content"><para lang="zh">待翻译文本集合。</para><para lang="en">The collection of text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Key 或 Region，或超时值为负数时抛出。</para><para lang="en">Thrown when Key or Region is not configured, or the timeout is negative.</para></exception>
    /// <exception cref="Azure.RequestFailedException"><para lang="zh">Azure 翻译请求失败时抛出。</para><para lang="en">Thrown when the Azure translation request fails.</para></exception>
    /// <exception cref="TimeoutException"><para lang="zh">请求超过配置的总超时时抛出。</para><para lang="en">Thrown when the request exceeds the configured overall timeout.</para></exception>
    /// <exception cref="OperationCanceledException"><para lang="zh">调用方取消请求时抛出。</para><para lang="en">Thrown when the caller cancels the request.</para></exception>
    Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(string targetLanguage, IEnumerable<string> content, string? sourceLanguage = null, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">翻译文本集合到多个目标语言。</para>
    /// <para lang="en">Translates a collection of text into multiple target languages.</para>
    /// </summary>
    /// <param name="targetLanguages"><para lang="zh">目标语言集合。</para><para lang="en">The collection of target languages.</para></param>
    /// <param name="content"><para lang="zh">待翻译文本集合。</para><para lang="en">The collection of text to translate.</para></param>
    /// <param name="sourceLanguage"><para lang="zh">可选的源语言。</para><para lang="en">The optional source language.</para></param>
    /// <param name="cancellationToken"><para lang="zh">取消令牌。</para><para lang="en">The cancellation token.</para></param>
    /// <returns><para lang="zh">翻译结果列表。</para><para lang="en">A list of translation results.</para></returns>
    /// <exception cref="InvalidOperationException"><para lang="zh">未配置 Key 或 Region，或超时值为负数时抛出。</para><para lang="en">Thrown when Key or Region is not configured, or the timeout is negative.</para></exception>
    /// <exception cref="Azure.RequestFailedException"><para lang="zh">Azure 翻译请求失败时抛出。</para><para lang="en">Thrown when the Azure translation request fails.</para></exception>
    /// <exception cref="TimeoutException"><para lang="zh">请求超过配置的总超时时抛出。</para><para lang="en">Thrown when the request exceeds the configured overall timeout.</para></exception>
    /// <exception cref="OperationCanceledException"><para lang="zh">调用方取消请求时抛出。</para><para lang="en">Thrown when the caller cancels the request.</para></exception>
    Task<IReadOnlyList<TranslatedTextItem>> TranslateAsync(IEnumerable<string> targetLanguages, IEnumerable<string> content, string? sourceLanguage = null, CancellationToken cancellationToken = default);
}
