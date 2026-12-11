// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.JSInterop;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">语音合成服务</para>
/// <para lang="en">Speech Synthesis Service</para>
/// <para><version>11.1.0</version></para>
/// </summary>
/// <param name="options">Azure Speech 配置 / Azure Speech options.</param>
/// <param name="runtime">JavaScript 运行时 / JavaScript runtime.</param>
/// <param name="factory">HTTP 客户端工厂 / HTTP client factory.</param>
/// <param name="cache">令牌缓存 / Token cache.</param>
/// <param name="logger">日志记录器 / Logger.</param>
public sealed class SynthesizerService(IOptionsMonitor<AzureSpeechOption> options,
    IJSRuntime runtime,
    IHttpClientFactory factory,
    IMemoryCache cache,
    ILogger<SynthesizerService> logger) : ISynthesizerService, IAsyncDisposable
{
    private DotNetObjectReference<SynthesizerService>? _interop;

    private IJSObjectReference? _module;

    private SpeechTokenProvider? _provider;

    private bool _isSynthesizing;

    private Func<SynthesizerStatus, string?, Task>? _callback;

    private bool _disposed;

    /// <inheritdoc />
    public Task SynthesizerOnceAsync(string inputText, string speechSynthesisLanguage)
        => SynthesizerOnceCoreAsync(inputText, speechSynthesisLanguage, null);

    /// <summary>
    /// <para lang="zh">启动一次合成并通过回调返回状态和错误。</para>
    /// <para lang="en">Starts one synthesis operation and reports status and errors through a callback.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="inputText">待合成文本 / Text to synthesize.</param>
    /// <param name="speechSynthesisLanguage">合成语言代码 / Synthesis language code.</param>
    /// <param name="callback">可选合成回调 / Optional synthesis callback.</param>
    /// <returns>启动任务 / The start task.</returns>
    public Task SynthesizerOnceAsync(string inputText, string speechSynthesisLanguage, Func<SynthesizerStatus, string?, Task>? callback)
        => SynthesizerOnceCoreAsync(inputText, speechSynthesisLanguage, callback);

    private async Task SynthesizerOnceCoreAsync(string inputText, string speechSynthesisLanguage, Func<SynthesizerStatus, string?, Task>? callback)
    {
        _isSynthesizing = true;
        _callback = callback;
        try
        {
            var azureSpeechOption = options.CurrentValue;
            _provider ??= new SpeechTokenProvider(azureSpeechOption, factory, cache);
            var token = await _provider.GetTokenAsync();
            if (!_isSynthesizing) return;
            if (_module is null)
            {
                var module = await runtime.InvokeAsync<IJSObjectReference>("import", "./_content/BootstrapBlazor.AzureSpeech/js/speech.js");
                if (!_isSynthesizing)
                {
                    await module.DisposeAsync();
                    return;
                }
                _module = module;
            }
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

    /// <inheritdoc />
    public async Task CloseAsync()
    {
        var isSynthesizing = _isSynthesizing;
        var callback = _callback;
        _isSynthesizing = false;
        _callback = null;
        if (isSynthesizing && _module is not null)
        {
            await _module.InvokeVoidAsync("bb_azure_close_synthesizer");
        }
        if (isSynthesizing && callback is not null)
        {
            await callback(SynthesizerStatus.Cancel, null);
        }
    }

    /// <summary>
    /// <para lang="zh">接收并转发浏览器端的合成状态及错误。</para>
    /// <para lang="en">Receives and forwards browser-side synthesis status and errors.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <param name="status">合成状态 / Synthesis status.</param>
    /// <param name="error">错误详情 / Error details.</param>
    /// <returns>回调任务 / The callback task.</returns>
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

    /// <summary>
    /// <para lang="zh">释放合成服务及浏览器端资源。</para>
    /// <para lang="en">Disposes the synthesis service and its browser resources.</para>
    /// <para><version>11.1.0</version></para>
    /// </summary>
    /// <returns>释放任务 / The disposal task.</returns>
    public async ValueTask DisposeAsync()
    {
        if (_disposed) return;
        _disposed = true;
        try
        {
            await CloseAsync();
        }
        catch (JSDisconnectedException ex)
        {
            logger.LogDebug(ex, "The browser disconnected while closing speech synthesis.");
        }
        finally
        {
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
        }
        GC.SuppressFinalize(this);
    }
}
