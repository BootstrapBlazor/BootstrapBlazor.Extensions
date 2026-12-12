// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

sealed class SynthesizerService(IOptions<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<SynthesizerService> logger) : ISynthesizerService
{
    private DotNetObjectReference<SynthesizerService>? _interop;

    private IJSObjectReference? _module;

    private SpeechTokenProvider? _provider;

    private bool _isSynthesizing;

    private Func<SynthesizerStatus, string?, Task>? _callback;

    public async Task SynthesizerOnceAsync(string inputText, string speechSynthesisLanguage, Func<SynthesizerStatus, string?, Task>? callback)
    {
        _isSynthesizing = true;
        _callback = callback;
        try
        {
            var azureSpeechOption = options.Value;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            _module ??= await runtime.InvokeAsync<IJSObjectReference>("import", "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
            var token = await _provider.GetTokenAsync();
            _interop ??= DotNetObjectReference.Create(this);
            await _module.InvokeVoidAsync("bb_azure_speech_synthesizerOnce", _interop, nameof(Callback), token, azureSpeechOption.EndPoint, speechSynthesisLanguage, azureSpeechOption.SpeechSynthesisVoiceName, inputText);
        }
        catch
        {
            _isSynthesizing = false;
            _callback = null;
            throw;
        }
    }

    public async Task CloseAsync()
    {
        var isSynthesizing = _isSynthesizing;
        var callback = _callback;
        _isSynthesizing = false;
        _callback = null;
        if (!isSynthesizing)
        {
            return;
        }

        try
        {
            if (_module is not null)
            {
                await _module.InvokeVoidAsync("bb_azure_close_synthesizer");
            }
            if (callback is not null)
            {
                await callback(SynthesizerStatus.Cancel, null);
            }
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while closing the synthesizer.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Error occurred while closing the synthesizer.");
        }
    }

    [JSInvokable]
    public async Task Callback(SynthesizerStatus status, string? error)
    {
        if (!_isSynthesizing) return;
        logger.LogInformation("SynthesizerStatus: {Status}", status);
        if (status == SynthesizerStatus.Error)
        {
            logger.LogError("Speech synthesis failed: {Error}", error);
        }
        var callback = _callback;
        if (status is SynthesizerStatus.Finished or SynthesizerStatus.Cancel or SynthesizerStatus.Error)
        {
            _isSynthesizing = false;
            _callback = null;
        }
        if (callback is not null) await callback(status, error);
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
