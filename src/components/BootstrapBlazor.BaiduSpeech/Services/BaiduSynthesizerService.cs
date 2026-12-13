// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

sealed class BaiduSynthesizerService(BaiduSynthesisClient client, IJSRuntime runtime, ILogger logger) : ISynthesizerService
{
#if NET9_0_OR_GREATER
    private readonly Lock _sync = new();
#else
    private readonly object _sync = new();
#endif
    private BaiduSynthesisSession? _current;
    private bool _disposed;

    public async Task SynthesizerOnceAsync(string inputText, string speechSynthesisLanguage, Func<SynthesizerStatus, string?, Task>? callback)
    {
        if (string.IsNullOrWhiteSpace(inputText)) throw new ArgumentException("Text is required.", nameof(inputText));
        BaiduSpeechOption.NormalizeLanguage(speechSynthesisLanguage);
        BaiduSynthesisSession playback;
        lock (_sync)
        {
            if (_disposed) throw new ObjectDisposedException(nameof(BaiduSynthesizerService));
            if (_current is not null) throw new InvalidOperationException("Speech synthesis is already in progress.");
            _current = playback = new BaiduSynthesisSession(callback);
        }

        var token = playback.Cancellation.Token;
        try
        {
            var audio = await client.SynthesizeAsync(inputText, token);
            token.ThrowIfCancellationRequested();
            await playback.NotifyAsync(SynthesizerStatus.Synthesizer);
            lock (_sync)
            {
                token.ThrowIfCancellationRequested();
                playback.Playing = PlayAsync(playback, audio, token);
            }
        }
        catch (OperationCanceledException) when (token.IsCancellationRequested)
        {
            playback.Cancellation.Dispose();
        }
        catch
        {
            End(playback);
            throw;
        }
    }

    private async Task PlayAsync(BaiduSynthesisSession playback, byte[] audio, CancellationToken token)
    {
        string? error = null;
        try
        {
            await using var player = await BaiduSpeechDevice.CreateAsync(runtime, "createPlayer", logger, token);
            await player.Instance.InvokeVoidAsync("play", token, audio);
        }
        catch (OperationCanceledException) when (token.IsCancellationRequested)
        {
            // CloseAsync reports cancellation after the player has been released.
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Baidu speech playback failed.");
            error = ex.Message;
        }

        if (!End(playback)) return;
        try
        {
            await playback.NotifyAsync(error is null ? SynthesizerStatus.Finished : SynthesizerStatus.Error, error);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Speech playback callback failed.");
        }
    }

    private bool End(BaiduSynthesisSession playback)
    {
        lock (_sync)
        {
            playback.Cancellation.Dispose();
            if (_current != playback) return false;
            _current = null;
            return true;
        }
    }

    public async Task CloseAsync()
    {
        BaiduSynthesisSession? playback;
        lock (_sync)
        {
            playback = _current;
            if (playback is null) return;
            _current = null;
            playback.Cancellation.Cancel();
        }
        await playback.Playing;
        await playback.NotifyAsync(SynthesizerStatus.Cancel);
    }

    public ValueTask DisposeAsync()
    {
        lock (_sync)
        {
            _disposed = true;
        }
        return new(CloseAsync());
    }
}
