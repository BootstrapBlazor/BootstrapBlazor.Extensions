// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

namespace BootstrapBlazor.Components.Services.Internal;

sealed class SynthesisSession(Func<SynthesizerStatus, string?, Task>? callback)
{
    public CancellationTokenSource Cancellation { get; } = new();
    public Task Playing { get; set; } = Task.CompletedTask;
    public Task NotifyAsync(SynthesizerStatus status, string? error = null) => callback?.Invoke(status, error) ?? Task.CompletedTask;
}
