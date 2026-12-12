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

sealed class RecognizerService(IOptions<AzureSpeechOption> options,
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

    private CancellationTokenRegistration _cancellationRegistration;

    public async Task RecognizeOnceAsync(string speechRecognitionLanguage, string? targetLanguage, Func<RecognizerStatus, string?, Task> callback, CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        _isRecognizing = true;
        _callback = callback;
        try
        {
            // 初始化 JS 模块和 DotNetObjectReference
            _module ??= await runtime.InvokeAsync<IJSObjectReference>("import", cancellationToken, "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
            _interop ??= DotNetObjectReference.Create(this);

            // 获得 Token
            var azureSpeechOption = options.Value;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetTokenAsync(cancellationToken);
            if (callback is not null) await callback(RecognizerStatus.Start, null);

            // 调用 JS 方法进行语音识别
            cancellationToken.ThrowIfCancellationRequested();
            await _module.InvokeVoidAsync("bb_azure_speech_recognizeOnce", cancellationToken, _interop, nameof(Callback), token, azureSpeechOption.EndPoint, speechRecognitionLanguage, targetLanguage);
            RegisterCancellation(cancellationToken);
        }
        catch
        {
            _isRecognizing = false;
            _callback = null;
            ClearCancellationRegistration();
            if (cancellationToken.IsCancellationRequested && _module is not null)
            {
                try
                {
                    await _module.InvokeVoidAsync("bb_azure_close_recognizer");
                }
                catch (JSDisconnectedException ex)
                {
                    logger.LogDebug(ex, "The browser disconnected while cancelling speech recognition.");
                }
            }
            throw;
        }
    }

    private void RegisterCancellation(CancellationToken cancellationToken)
    {
        if (!cancellationToken.CanBeCanceled) return;

        _cancellationRegistration = cancellationToken.Register(static state =>
        {
            if (state is RecognizerService service)
            {
                _ = service.CancelRecognitionAsync();
            }
        }, this);
    }

    private async Task CancelRecognitionAsync()
    {
        try
        {
            await CloseAsync();
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Error occurred while cancelling speech recognition.");
        }
    }

    private void ClearCancellationRegistration()
    {
        _cancellationRegistration.Unregister();
        _cancellationRegistration = default;
    }

    public async IAsyncEnumerable<(string Text, bool IsFinal)> RecognizeContinuousAsync(string speechRecognitionLanguage, [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        var stream = Channel.CreateUnbounded<(string Text, bool IsFinal)>();
        _stream = stream;
        _isRecognizing = true;
        using var refreshCancellation = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        var refreshTask = Task.CompletedTask;
        try
        {
            var azureSpeechOption = options.Value;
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

    public async Task CloseAsync()
    {
        var isRecognizing = _isRecognizing;
        var callback = _callback;
        var stream = _stream;
        _isRecognizing = false;
        _callback = null;
        ClearCancellationRegistration();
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
            ClearCancellationRegistration();
        }
        if (callback is not null) await callback(status, result);
    }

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

    public async ValueTask DisposeAsync()
    {
        await CloseAsync();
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

        GC.SuppressFinalize(this);
    }
}
