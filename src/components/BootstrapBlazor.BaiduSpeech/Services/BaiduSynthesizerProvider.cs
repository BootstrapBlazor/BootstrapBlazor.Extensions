// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

sealed class BaiduSynthesizerProvider(BaiduSynthesisClient client, IJSRuntime runtime, ILogger<BaiduSynthesizerService> logger) : ISynthesizerProvider
{
    public ISynthesizerService CreateSynthesizer() => new BaiduSynthesizerService(client, runtime, logger);
}
