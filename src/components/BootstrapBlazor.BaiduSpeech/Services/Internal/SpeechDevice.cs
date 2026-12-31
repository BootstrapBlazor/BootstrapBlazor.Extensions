// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components.Services.Internal;

sealed class SpeechDevice(IJSObjectReference device, ILogger logger) : IAsyncDisposable
{
    public IJSObjectReference Instance => device;

    public static async Task<SpeechDevice> CreateAsync(IJSRuntime runtime, string factory, ILogger logger, CancellationToken cancellationToken)
    {
        try
        {
            await using var module = await runtime.InvokeAsync<IJSObjectReference>("import", cancellationToken, "./_content/BootstrapBlazor.BaiduSpeech/js/speech.js");
            return new(await module.InvokeAsync<IJSObjectReference>(factory, cancellationToken), logger);
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while creating the speech device.");
            throw;
        }
    }

    public async ValueTask DisposeAsync()
    {
        try
        {
            await using (device)
            {
                await device.InvokeVoidAsync("stop");
            }
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while releasing the speech device.");
        }
    }
}
