// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using BootstrapBlazor.Components;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.AzureSpeech.Internal;

sealed class SynthesizerService(IOptions<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<SynthesizerService> logger) : ISynthesizerService
{
    private DotNetObjectReference<SynthesizerService>? _interop;

    private IJSObjectReference? _module;

    private SpeechTokenProvider? _provider;

    private SynthesisSession? _session;

    private sealed class SynthesisSession(Func<SynthesizerStatus, string?, Task>? callback)
    {
        private int _ended;

        public string Id { get; } = Guid.NewGuid().ToString("N");

        public Func<SynthesizerStatus, string?, Task>? Callback { get; } = callback;

        public bool IsEnded => Volatile.Read(ref _ended) != 0;

        public bool TryEnd() => Interlocked.Exchange(ref _ended, 1) == 0;
    }

    public async Task SynthesizerOnceAsync(string inputText, string speechSynthesisLanguage, Func<SynthesizerStatus, string?, Task>? callback)
    {
        var session = new SynthesisSession(callback);
        if (Interlocked.CompareExchange(ref _session, session, null) is not null)
        {
            throw new InvalidOperationException("Speech synthesis is already in progress.");
        }

        try
        {
            var azureSpeechOption = options.Value;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetTokenAsync();
            if (session.IsEnded) return;
            if (_module is null)
            {
                var module = await runtime.InvokeAsync<IJSObjectReference>("import", "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
                if (session.IsEnded)
                {
                    await module.DisposeAsync();
                    return;
                }
                _module = module;
            }
            if (session.IsEnded) return;
            _interop ??= DotNetObjectReference.Create(this);
            await _module.InvokeVoidAsync("bb_azure_speech_synthesizerOnce", session.Id, _interop, nameof(Callback), token, azureSpeechOption.EndPoint, speechSynthesisLanguage, azureSpeechOption.SpeechSynthesisVoiceName, inputText);
            if (session.IsEnded)
            {
                try
                {
                    await _module.InvokeVoidAsync("bb_azure_close_synthesizer", session.Id);
                }
                catch (Exception ex) when (ex is JSDisconnectedException or ObjectDisposedException)
                {
                    logger.LogDebug(ex, "The synthesizer could not be closed after the session ended.");
                }
            }
        }
        catch (Exception ex)
        {
            if (!session.TryEnd())
            {
                logger.LogDebug(ex, "Speech synthesis startup failed after the session ended.");
                return;
            }
            _session = null;
            throw;
        }
    }

    public async Task CloseAsync()
    {
        var session = _session;
        if (session is null || !session.TryEnd())
        {
            return;
        }

        try
        {
            if (_module is not null)
            {
                await _module.InvokeVoidAsync("bb_azure_close_synthesizer", session.Id);
            }
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while closing the synthesizer.");
        }
        finally
        {
            _session = null;
        }
        if (session.Callback is not null)
        {
            await session.Callback(SynthesizerStatus.Cancel, null);
        }
    }

    [JSInvokable]
    public async Task Callback(string id, SynthesizerStatus status, string? error)
    {
        var session = _session;
        if (session is null || session.Id != id || session.IsEnded) return;
        if (status is SynthesizerStatus.Finished or SynthesizerStatus.Cancel or SynthesizerStatus.Error)
        {
            if (!session.TryEnd()) return;
            _session = null;
        }
        logger.LogInformation("SynthesizerStatus: {Status}", status);
        if (status == SynthesizerStatus.Error)
        {
            logger.LogError("Speech synthesis failed: {Error}", error);
        }
        if (session.Callback is not null) await session.Callback(status, error);
    }

    public async ValueTask DisposeAsync()
    {
        try
        {
            await CloseAsync();
        }
        finally
        {
            _interop?.Dispose();
            try
            {
                if (_module is not null) await _module.DisposeAsync();
            }
            catch (JSDisconnectedException ex)
            {
                logger.LogDebug(ex, "The browser disconnected while disposing the speech module.");
            }
        }

        GC.SuppressFinalize(this);
    }
}
