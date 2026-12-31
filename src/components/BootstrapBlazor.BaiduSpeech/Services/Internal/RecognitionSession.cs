// Copyright (c) BootstrapBlazor & Argo Zhang (argo@live.ca). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone

using Microsoft.Extensions.Logging;
using Microsoft.JSInterop;
using System.Net.WebSockets;
using System.Text.Json;
using System.Threading.Channels;

namespace BootstrapBlazor.Components.Services.Internal;

sealed class RecognitionSession : IDisposable
{
    private readonly Channel<(string Text, bool IsFinal)> _results = Channel.CreateBounded<(string, bool)>(64);
    private readonly CancellationTokenSource _drainTimeout = new();
    private readonly CancellationTokenSource _stop;
    private readonly CancellationTokenSource _abort;
    private readonly Task _completion;

    public ChannelReader<(string Text, bool IsFinal)> Results => _results.Reader;

    public RecognitionSession(IJSRuntime runtime, ILogger logger, BaiduSpeechOption option, int model, CancellationToken cancellationToken)
    {
        _abort = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, _drainTimeout.Token);
        _stop = CancellationTokenSource.CreateLinkedTokenSource(_abort.Token);
        _completion = RunAsync(runtime, logger, option, model);
    }

    public Task StopAsync(bool abort)
    {
        // A manual stop drains the last sentence. Cancellation or an early break discards it.
        if (abort)
        {
            _abort.Cancel();
        }
        else if (!_stop.IsCancellationRequested)
        {
            _drainTimeout.CancelAfter(TimeSpan.FromSeconds(5));
            _stop.Cancel();
        }
        return _completion;
    }

    private async Task RunAsync(IJSRuntime runtime, ILogger logger, BaiduSpeechOption option, int model)
    {
        try
        {
            await using var microphone = await SpeechDevice.CreateAsync(runtime, "createRecorder", logger, _stop.Token);
            await microphone.Instance.InvokeVoidAsync("start", _stop.Token);
            using var socket = new ClientWebSocket();
            await ConnectAsync(socket, option, model, _stop.Token);
            await Task.WhenAll(ReceiveAsync(socket, logger), SendAudioAsync(socket, microphone.Instance));
        }
        catch (OperationCanceledException ex) when (_drainTimeout.IsCancellationRequested)
        {
            _results.Writer.TryComplete(new TimeoutException("Baidu speech recognition did not finish in time.", ex));
            return;
        }
        catch (OperationCanceledException) when (_stop.IsCancellationRequested)
        {
            // The caller's cancellation is observed by the stream reader.
        }
        catch (Exception ex)
        {
            _results.Writer.TryComplete(ex);
            return;
        }
        _results.Writer.TryComplete();
    }

    private static async Task ConnectAsync(ClientWebSocket socket, BaiduSpeechOption option, int model, CancellationToken cancellationToken)
    {
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        if (option.Timeout > 0) timeout.CancelAfter(option.Timeout);
        try
        {
            await socket.ConnectAsync(new Uri($"wss://vop.baidu.com/realtime_asr?sn={Guid.NewGuid():D}"), timeout.Token);
            var start = JsonSerializer.SerializeToUtf8Bytes(new
            {
                type = "START",
                data = new { appid = option.AppId, appkey = option.ApiKey, cuid = BaiduSpeechOption.ClientId, dev_pid = model, format = "pcm", sample = 16000 }
            });
            await socket.SendAsync(start.AsMemory(), WebSocketMessageType.Text, true, timeout.Token);
        }
        catch (OperationCanceledException ex) when (timeout.IsCancellationRequested && !cancellationToken.IsCancellationRequested)
        {
            throw new TimeoutException("Baidu speech recognition connection timed out.", ex);
        }
    }

    private async Task SendAudioAsync(WebSocket socket, IJSObjectReference microphone)
    {
        try
        {
            while (true)
            {
                var drain = _stop.IsCancellationRequested;
                var frame = await microphone.InvokeAsync<byte[]?>("read", _abort.Token, drain);
                if (drain && frame is null) break;
                if (frame is not { Length: 5120 }) throw new InvalidDataException("Expected 160 ms of 16 kHz mono PCM audio.");
                await socket.SendAsync(frame.AsMemory(), WebSocketMessageType.Binary, true, _abort.Token);
            }
            var finish = JsonSerializer.SerializeToUtf8Bytes(new { type = "FINISH" });
            await socket.SendAsync(finish.AsMemory(), WebSocketMessageType.Text, true, _abort.Token);
        }
        catch
        {
            _abort.Cancel();
            throw;
        }
    }

    private async Task ReceiveAsync(WebSocket socket, ILogger logger)
    {
        var buffer = new byte[64 * 1024];
        try
        {
            while (true)
            {
                int length = 0;
                ValueWebSocketReceiveResult frame;
                do
                {
                    if (length == buffer.Length) throw new InvalidDataException("Baidu speech response is too large.");
                    frame = await socket.ReceiveAsync(buffer.AsMemory(length), _abort.Token);
                    if (frame.MessageType == WebSocketMessageType.Close)
                    {
                        if (socket.CloseStatus != WebSocketCloseStatus.NormalClosure)
                        {
                            throw new WebSocketException($"Baidu speech recognition closed with status {socket.CloseStatus}.");
                        }
                        return;
                    }
                    if (frame.MessageType != WebSocketMessageType.Text) throw new InvalidDataException("Expected a Baidu speech text response.");
                    length += frame.Count;
                }
                while (!frame.EndOfMessage);

                if (ParseResult(buffer.AsMemory(0, length), logger) is { } result && !_results.Writer.TryWrite(result))
                {
                    throw new InvalidOperationException("Speech recognition results are not being read fast enough.");
                }
            }
        }
        finally
        {
            _abort.Cancel();
        }
    }

    private static (string Text, bool IsFinal)? ParseResult(ReadOnlyMemory<byte> data, ILogger logger)
    {
        using var message = JsonDocument.Parse(data);
        var root = message.RootElement;
        var code = root.TryGetProperty("err_no", out var error) && error.ValueKind == JsonValueKind.Number && error.TryGetInt32(out var errNo) ? errNo : 0;
        if (code == -3005)
        {
            // A noisy utterance invalidates the current preview, not the session.
            logger.LogDebug("Baidu speech recognition rejected one utterance (code -3005).");
            return ("", false);
        }
        if (code != 0)
        {
            var reason = root.TryGetProperty("err_msg", out var msg) && msg.ValueKind == JsonValueKind.String ? msg.GetString() : null;
            throw new InvalidDataException(string.IsNullOrWhiteSpace(reason)
                ? $"Baidu speech recognition failed (code {code})."
                : $"Baidu speech recognition failed (code {code}: {reason}).");
        }
        var type = root.TryGetProperty("type", out var kind) && kind.ValueKind == JsonValueKind.String ? kind.GetString() : null;
        if (type == "HEARTBEAT")
        {
            return null;
        }
        if (type is not ("MID_TEXT" or "FIN_TEXT") || !root.TryGetProperty("result", out var result) || result.ValueKind != JsonValueKind.String || result.GetString() is not { } text)
        {
            throw new InvalidDataException("Invalid Baidu speech recognition result.");
        }
        return (text, type == "FIN_TEXT");
    }

    public void Dispose()
    {
        _stop.Dispose();
        _abort.Dispose();
        _drainTimeout.Dispose();
    }
}
