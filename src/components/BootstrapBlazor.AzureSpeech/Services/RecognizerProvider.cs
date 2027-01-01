// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

sealed class RecognizerProvider(IOptions<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<AzureSpeech.Internal.RecognizerService> logger) : IRecognizerProvider
{
    public IRecognizerService CreateRecognizer() => new AzureSpeech.Internal.RecognizerService(options, runtime, factory, cache, logger);

    public Task InvokeAsync(RecognizerOption option) => Task.CompletedTask;
}
