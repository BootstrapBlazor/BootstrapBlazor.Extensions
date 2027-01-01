// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

sealed class SynthesizerProvider(IOptions<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<AzureSpeech.Internal.SynthesizerService> logger) : ISynthesizerProvider
{
    public ISynthesizerService CreateSynthesizer() => new AzureSpeech.Internal.SynthesizerService(options, runtime, factory, cache, logger);

    public Task InvokeAsync(SynthesizerOption option) => Task.CompletedTask;
}
