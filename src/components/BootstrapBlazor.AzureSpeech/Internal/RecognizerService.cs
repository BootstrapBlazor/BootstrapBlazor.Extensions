// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using BootstrapBlazor.Components;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;
using System.Runtime.CompilerServices;
using System.Threading.Channels;

namespace BootstrapBlazor.AzureSpeech.Internal;

sealed class RecognizerService(IOptions<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<RecognizerService> logger) : IRecognizerService
{
    private DotNetObjectReference<RecognizerService>? _interop;

    private IJSObjectReference? _module;

    private SpeechTokenProvider? _provider;

    private string? _sessionId;

    private Func<RecognizerStatus, string?, Task>? _callback;

    private Channel<(string Text, bool IsFinal)>? _stream;

    private CancellationTokenRegistration _cancellationRegistration;

    private string BeginRecognition()
    {
        var id = Guid.NewGuid().ToString("N");
        if (_stream is not null || Interlocked.CompareExchange(ref _sessionId, id, null) is not null)
        {
            throw new InvalidOperationException("Speech recognition is already in progress.");
        }
        return id;
    }

    public async Task RecognizeOnceAsync(string speechRecognitionLanguage, string? targetLanguage, Func<RecognizerStatus, string?, Task> callback, CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        var id = BeginRecognition();
        _callback = callback;
        try
        {
            // 初始化 JS 模块和 DotNetObjectReference
            if (!await InitializeAsync(id, cancellationToken)) return;

            // 获得 Token
            var azureSpeechOption = options.Value;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetTokenAsync(cancellationToken);
            if (_sessionId != id) return;
            if (callback is not null) await callback(RecognizerStatus.Start, null);

            // 调用 JS 方法进行语音识别
            cancellationToken.ThrowIfCancellationRequested();
            if (Volatile.Read(ref _sessionId) != id) return;
            await _module!.InvokeVoidAsync("bb_azure_speech_recognizeOnce", cancellationToken, id, _interop, nameof(Callback), token, azureSpeechOption.EndPoint, speechRecognitionLanguage, targetLanguage);
            if (Volatile.Read(ref _sessionId) == id) RegisterCancellation(id, cancellationToken);
        }
        catch
        {
            if (Interlocked.CompareExchange(ref _sessionId, null, id) != id) throw;
            _callback = null;
            ClearCancellationRegistration();
            if (cancellationToken.IsCancellationRequested && _module is not null)
            {
                try
                {
                    await _module.InvokeVoidAsync("bb_azure_close_recognizer", id);
                }
                catch (JSDisconnectedException ex)
                {
                    logger.LogDebug(ex, "The browser disconnected while cancelling speech recognition.");
                }
            }
            throw;
        }
    }

    private async Task<bool> InitializeAsync(string id, CancellationToken cancellationToken)
    {
        if (_module is null)
        {
            try
            {
                var module = await runtime.InvokeAsync<IJSObjectReference>("import", cancellationToken, "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
                if (_sessionId != id)
                {
                    await module.DisposeAsync();
                    return false;
                }
                _module = module;
            }
            catch (JSDisconnectedException ex)
            {
                logger.LogDebug(ex, "The browser disconnected while importing the speech module.");
                throw;
            }
        }
        _interop ??= DotNetObjectReference.Create(this);
        return true;
    }

    private void RegisterCancellation(string id, CancellationToken cancellationToken)
    {
        if (!cancellationToken.CanBeCanceled) return;

        var registration = cancellationToken.Register(() =>
        {
            if (Volatile.Read(ref _sessionId) == id) _ = CancelRecognitionAsync();
        });
        _cancellationRegistration = registration;
        if (Volatile.Read(ref _sessionId) != id) ClearCancellationRegistration();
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
        cancellationToken.ThrowIfCancellationRequested();
        using var refreshCancellation = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        var id = BeginRecognition();
        var stream = Channel.CreateUnbounded<(string Text, bool IsFinal)>();
        _stream = stream;
        var refreshTask = Task.CompletedTask;
        try
        {
            var azureSpeechOption = options.Value;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetFreshTokenAsync(cancellationToken);
            if (_sessionId != id || !await InitializeAsync(id, cancellationToken)) yield break;
            try
            {
                await _module!.InvokeVoidAsync("bb_azure_start_continuous_recognition", cancellationToken, id, _interop, nameof(StreamCallback), token, azureSpeechOption.EndPoint, speechRecognitionLanguage);
            }
            catch (JSDisconnectedException ex)
            {
                logger.LogDebug(ex, "The browser disconnected while starting speech recognition.");
                throw;
            }
            refreshTask = RefreshTokenAsync(id, stream, refreshCancellation.Token);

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

    private async Task RefreshTokenAsync(string id, Channel<(string Text, bool IsFinal)> stream, CancellationToken cancellationToken)
    {
        try
        {
            while (true)
            {
                await Task.Delay(TimeSpan.FromMinutes(8), cancellationToken);
                var token = await _provider!.GetFreshTokenAsync(cancellationToken);
                await _module!.InvokeVoidAsync("bb_azure_update_recognizer_token", cancellationToken, id, token);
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
        var id = Interlocked.Exchange(ref _sessionId, null);
        if (id is null) return;
        var callback = Interlocked.Exchange(ref _callback, null);
        var stream = _stream;
        ClearCancellationRegistration();
        try
        {
            if (_module is not null)
            {
                await _module.InvokeVoidAsync(stream is null ? "bb_azure_close_recognizer" : "bb_azure_stop_continuous_recognition", id);
            }
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while closing the recognizer.");
        }
        finally
        {
            stream?.Writer.TryComplete();
        }
        if (callback is not null)
        {
            await callback(RecognizerStatus.Close, null);
        }
    }

    [JSInvokable]
    public async Task Callback(string id, RecognizerStatus status, string? result)
    {
        if (Volatile.Read(ref _sessionId) != id) return;
        Func<RecognizerStatus, string?, Task>? callback;
        if (status is RecognizerStatus.Finished or RecognizerStatus.Error or RecognizerStatus.Close)
        {
            if (Interlocked.CompareExchange(ref _sessionId, null, id) != id) return;
            callback = Interlocked.Exchange(ref _callback, null);
            ClearCancellationRegistration();
        }
        else
        {
            callback = _callback;
        }
        logger.LogInformation("RecognizerStatus: {Status}", status);
        if (callback is not null) await callback(status, result);
    }

    [JSInvokable]
    public void StreamCallback(string id, string status, string? text)
    {
        if (Volatile.Read(ref _sessionId) != id) return;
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
