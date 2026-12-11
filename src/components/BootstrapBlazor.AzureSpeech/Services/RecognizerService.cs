// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;
using System.Runtime.CompilerServices;
using System.Threading.Channels;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">通过浏览器端 Azure Speech SDK 执行语音识别。</para>
/// <para lang="en">Performs speech recognition through the browser-side Azure Speech SDK.</para>
/// <para><version>11.1.0</version></para>
/// </summary>
/// <param name="options">Azure Speech 配置 / Azure Speech options.</param>
/// <param name="runtime">JavaScript 运行时 / JavaScript runtime.</param>
/// <param name="factory">HTTP 客户端工厂 / HTTP client factory.</param>
/// <param name="cache">令牌缓存 / Token cache.</param>
/// <param name="logger">日志记录器 / Logger.</param>
public sealed class RecognizerService(IOptionsMonitor<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<RecognizerService> logger) : IRecognizerService
{
    private DotNetObjectReference<RecognizerService>? _interop;

    private IJSObjectReference? _module;

    private SpeechTokenProvider? _provider;

    private bool _isRecognizing;

    private Func<RecognizerStatus, string?, Task>? _callback;

    private Channel<(string Text, bool IsFinal)>? _stream;

    private bool _disposed;

    /// <inheritdoc />
    public Task RecognizeOnceAsync(string speechRecognitionLanguage, string targetLanguage)
        => RecognizeOnceCoreAsync(speechRecognitionLanguage, targetLanguage, null);

    /// <summary>
    /// <para lang="zh">启动一次识别并通过回调返回状态和结果。</para>
    /// <para lang="en">Starts one recognition operation and reports its status and result through a callback.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="speechRecognitionLanguage">识别语言 / Recognition language.</param>
    /// <param name="targetLanguage">翻译目标语言；为 null 时只进行语音识别 / Translation target language; null performs speech recognition only.</param>
    /// <param name="callback">可选识别回调 / Optional recognition callback.</param>
    /// <returns>启动任务 / The start task.</returns>
    public Task RecognizeOnceAsync(string speechRecognitionLanguage, string? targetLanguage, Func<RecognizerStatus, string?, Task>? callback)
        => RecognizeOnceCoreAsync(speechRecognitionLanguage, targetLanguage, callback);

    /// <summary>
    /// <para lang="zh">连续识别语音，依次返回临时结果和最终结果。</para>
    /// <para lang="en">Continuously recognizes speech and streams interim and final results.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="speechRecognitionLanguage">识别语言 / Recognition language.</param>
    /// <param name="cancellationToken">取消令牌 / Cancellation token.</param>
    /// <returns>包含文字和最终结果标记的异步流 / An asynchronous stream of text and final-result flags.</returns>
    /// <remarks>
    /// <para lang="zh">枚举时开始识别；临时结果替换当前片段，最终结果追加到已识别文字。调用 <see cref="CloseAsync"/> 或结束枚举可停止识别。</para>
    /// <para lang="en">Recognition starts when the stream is enumerated. Interim results replace the current phrase and final results are appended. Call <see cref="CloseAsync"/> or end enumeration to stop recognition.</para>
    /// </remarks>
    public async IAsyncEnumerable<(string Text, bool IsFinal)> RecognizeContinuousAsync(
        string speechRecognitionLanguage,
        [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        var stream = Channel.CreateUnbounded<(string Text, bool IsFinal)>();
        _stream = stream;
        _isRecognizing = true;
        using var refreshCancellation = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        var refreshTask = Task.CompletedTask;
        try
        {
            var azureSpeechOption = options.CurrentValue;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetFreshTokenAsync(cancellationToken);
            if (!_isRecognizing) yield break;
            if (_module is null)
            {
                var module = await runtime.InvokeAsync<IJSObjectReference>("import", "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
                if (!_isRecognizing)
                {
                    await module.DisposeAsync();
                    yield break;
                }
                _module = module;
            }
            _interop ??= DotNetObjectReference.Create(this);
            await _module.InvokeVoidAsync("bb_azure_start_continuous_recognition", _interop, nameof(StreamCallback), token, azureSpeechOption.EndPoint, speechRecognitionLanguage);
            refreshTask = RefreshTokenAsync(stream, refreshCancellation.Token);

            await foreach (var result in stream.Reader.ReadAllAsync(cancellationToken))
            {
                yield return result;
            }
        }
        finally
        {
            refreshCancellation.Cancel();
            try
            {
                await CloseAsync();
            }
            finally
            {
                await refreshTask;
                _stream = null;
            }
        }
    }

    private async Task RefreshTokenAsync(Channel<(string Text, bool IsFinal)> stream, CancellationToken cancellationToken)
    {
        try
        {
            while (true)
            {
                await Task.Delay(TimeSpan.FromMinutes(8), cancellationToken);
                var token = await _provider!.GetFreshTokenAsync(cancellationToken);
                await _module!.InvokeVoidAsync("bb_azure_update_recognizer_token", cancellationToken, token);
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
        }
        catch (Exception ex)
        {
            stream.Writer.TryComplete(ex);
        }
    }

    private async Task RecognizeOnceCoreAsync(string speechRecognitionLanguage, string? targetLanguage, Func<RecognizerStatus, string?, Task>? callback)
    {
        _isRecognizing = true;
        _callback = callback;
        try
        {
            var azureSpeechOption = options.CurrentValue;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);

            var token = await _provider.GetTokenAsync();
            if (!_isRecognizing) return;
            if (_module is null)
            {
                var module = await runtime.InvokeAsync<IJSObjectReference>("import", "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
                if (!_isRecognizing)
                {
                    await module.DisposeAsync();
                    return;
                }
                _module = module;
            }
            if (!_isRecognizing) return;
            _interop ??= DotNetObjectReference.Create(this);
            if (callback is not null) await callback(RecognizerStatus.Start, null);
            if (!_isRecognizing) return;
            await _module.InvokeVoidAsync("bb_azure_speech_recognizeOnce", _interop, nameof(Callback), token, azureSpeechOption.EndPoint, speechRecognitionLanguage, targetLanguage);
        }
        catch
        {
            _isRecognizing = false;
            _callback = null;
            throw;
        }
    }

    /// <inheritdoc />
    public async Task CloseAsync()
    {
        var isRecognizing = _isRecognizing;
        var callback = _callback;
        var stream = _stream;
        _isRecognizing = false;
        _callback = null;
        try
        {
            if (isRecognizing && _module is not null)
            {
                await _module.InvokeVoidAsync(stream is null ? "bb_azure_close_recognizer" : "bb_azure_stop_continuous_recognition");
            }
        }
        finally
        {
            stream?.Writer.TryComplete();
        }
        if (isRecognizing && callback is not null)
        {
            await callback(RecognizerStatus.Close, null);
        }
    }

    /// <summary>
    /// <para lang="zh">接收并转发浏览器端的识别状态及结果。</para>
    /// <para lang="en">Receives and forwards browser-side recognition status and results.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="status">识别状态 / Recognition status.</param>
    /// <param name="result">识别结果 / Recognition result.</param>
    /// <returns>回调任务 / The callback task.</returns>
    [JSInvokable]
    public async Task Callback(RecognizerStatus status, string? result)
    {
        if (!_isRecognizing) return;
        logger.LogInformation("RecognizerStatus: {Status}", status);
        var callback = _callback;
        if (status is RecognizerStatus.Finished or RecognizerStatus.Error or RecognizerStatus.Close)
        {
            _isRecognizing = false;
            _callback = null;
        }
        if (callback is not null) await callback(status, result);
    }

    /// <summary>
    /// <para lang="zh">接收浏览器端的连续识别结果。</para>
    /// <para lang="en">Receives continuous recognition results from the browser.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="status">识别状态 / Recognition status.</param>
    /// <param name="text">识别文字或错误信息 / Recognized text or error message.</param>
    [JSInvokable]
    public void StreamCallback(string status, string? text)
    {
        var writer = _stream?.Writer;
        switch (status)
        {
            case "Recognizing":
                writer?.TryWrite((text ?? "", false));
                break;
            case "Recognized":
                writer?.TryWrite((text ?? "", true));
                break;
            case "Error":
                writer?.TryComplete(new InvalidOperationException(text));
                break;
            case "Closed":
                writer?.TryComplete();
                break;
        }
    }

    /// <inheritdoc />
    public async ValueTask DisposeAsync()
    {
        if (_disposed) return;
        _disposed = true;
        try
        {
            await CloseAsync();
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while closing speech recognition.");
        }
        finally
        {
            _interop?.Dispose();
            if (_module is not null)
            {
                try
                {
                    await _module.DisposeAsync();
                }
                catch (JSDisconnectedException ex)
                {
                    logger.LogDebug(ex, "The browser disconnected while disposing the speech module.");
                }
            }
        }
        GC.SuppressFinalize(this);
    }
}
