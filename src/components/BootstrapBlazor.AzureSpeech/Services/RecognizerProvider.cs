// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">创建 Azure Speech 语音识别服务。</para>
/// <para lang="en">Creates Azure Speech recognition services.</para>
/// </summary>
/// <param name="options">Azure Speech 配置 / Azure Speech configuration.</param>
/// <param name="runtime">JavaScript 运行时 / JavaScript runtime.</param>
/// <param name="factory">HTTP 客户端工厂 / HTTP client factory.</param>
/// <param name="cache">令牌缓存 / Token cache.</param>
/// <param name="logger">日志记录器 / Logger.</param>
sealed class RecognizerProvider(IOptionsMonitor<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<RecognizerService> logger) : IRecognizerProvider
{
    public IRecognizerService CreateRecognizer() => new RecognizerService(options, runtime, factory, cache, logger);
}
