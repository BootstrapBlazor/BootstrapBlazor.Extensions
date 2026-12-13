// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;
using System.Net.WebSockets;
using System.Runtime.CompilerServices;
using System.Text.Json;

namespace BootstrapBlazor.Components;

sealed class BaiduRecognizerService(IOptionsMonitor<BaiduSpeechOption> options, IJSRuntime runtime, ILogger logger) : IRecognizerService
{
    private readonly object _sync = new();
    private BaiduRecognitionSession? _session;
    private bool _disposed;

    public async Task RecognizeOnceAsync(string speechRecognitionLanguage, string targetLanguage,
        Func<RecognizerStatus, string?, Task> callback, CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(callback);
        if (!string.IsNullOrWhiteSpace(targetLanguage) &&
            BaiduSpeechOption.NormalizeLanguage(targetLanguage) != BaiduSpeechOption.NormalizeLanguage(speechRecognitionLanguage))
        {
            throw new NotSupportedException("Baidu speech recognition does not translate between languages.");
        }

        string? result = null;
        try
        {
            await foreach (var (text, isFinal) in RecognizeAsync(speechRecognitionLanguage, callback, cancellationToken))
            {
                if (isFinal && !string.IsNullOrWhiteSpace(text))
                {
                    result = text;
                    break;
                }
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            await callback(RecognizerStatus.Close, null);
            throw;
        }
        catch (Exception ex) when (ex is JSException or WebSocketException or InvalidDataException or JsonException or TimeoutException)
        {
            await callback(RecognizerStatus.Error, ex.Message);
            return;
        }
        await callback(result is null ? RecognizerStatus.Close : RecognizerStatus.Finished, result);
    }

    public IAsyncEnumerable<(string Text, bool IsFinal)> RecognizeContinuousAsync(string speechRecognitionLanguage, CancellationToken cancellationToken = default)
        => RecognizeAsync(speechRecognitionLanguage, null, cancellationToken);

    private async IAsyncEnumerable<(string Text, bool IsFinal)> RecognizeAsync(string language, Func<RecognizerStatus, string?, Task>? callback,
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        var option = options.CurrentValue;
        option.ValidateApiKey();
        if (option.AppId <= 0) throw new InvalidOperationException("Baidu speech recognition requires a positive AppId.");
        var model = BaiduSpeechOption.NormalizeLanguage(language) == "zh" ? 15372 : 17372;
        BaiduRecognitionSession session;
        lock (_sync)
        {
            if (_disposed) throw new ObjectDisposedException(nameof(BaiduRecognizerService));
            if (_session is not null) throw new InvalidOperationException("Speech recognition is already in progress.");
            _session = session = new BaiduRecognitionSession(runtime, logger, option, model, cancellationToken);
        }

        try
        {
            if (callback is not null) await callback(RecognizerStatus.Start, null);
            await foreach (var result in session.Results.ReadAllAsync(cancellationToken))
            {
                cancellationToken.ThrowIfCancellationRequested();
                yield return result;
            }
        }
        finally
        {
            await session.StopAsync(abort: true);
            lock (_sync)
            {
                _session = null;
                session.Dispose();
            }
        }
    }

    public Task CloseAsync()
    {
        lock (_sync)
        {
            return _session?.StopAsync(abort: false) ?? Task.CompletedTask;
        }
    }

    public ValueTask DisposeAsync()
    {
        lock (_sync)
        {
            _disposed = true;
            return new(_session?.StopAsync(abort: true) ?? Task.CompletedTask);
        }
    }
}
