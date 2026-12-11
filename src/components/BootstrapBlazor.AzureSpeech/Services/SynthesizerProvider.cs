// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

/// <summary>
/// Azure 语音合成提供类
/// </summary>
sealed class SynthesizerProvider(IOptionsMonitor<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<SynthesizerService> logger) : ISynthesizerProvider, IAsyncDisposable
{
    private SynthesizerService? _synthesizerService;

    public ISynthesizerService CreateSynthesizer()
    {
        _synthesizerService ??= new SynthesizerService(options, runtime, factory, cache, logger);
        return _synthesizerService;
    }

    public async ValueTask DisposeAsync()
    {
        if (_synthesizerService is not null)
        {
            await _synthesizerService.DisposeAsync();
        }
        GC.SuppressFinalize(this);
    }
}
