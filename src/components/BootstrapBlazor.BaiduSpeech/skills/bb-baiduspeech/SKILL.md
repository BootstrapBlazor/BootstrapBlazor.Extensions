---
name: bb-baiduspeech
description: 随 BootstrapBlazor.BaiduSpeech NuGet 包提供的 API 参考。需要接入百度语音识别与语音合成、查询相关组件或服务的公开 API，或修复相关调用错误时使用。
---

# BaiduSpeech API 参考

此 skill 随 `BootstrapBlazor.BaiduSpeech` NuGet 包分发，用于接入百度语音识别与语音合成。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 和 [ServiceCollectionExtensions](references/components/ServiceCollectionExtensions.txt) 确认注册方法。语音接口由 `BootstrapBlazor` 提供。

## 注册与配置

在 **Blazor 交互式服务端** 注册。浏览器只负责录音和播放，需要 HTTPS 或 localhost、麦克风授权和 AudioWorklet 支持。不要把密钥放入 WebAssembly、`wwwroot` 或源代码。

```csharp
builder.Services.AddBootstrapBlazorBaiduSpeech();
```

在 .NET 8 及以上版本中，除默认注册外，还会以 `"BootstrapBlazor.BaiduSpeech"` 为键注册 `IRecognizerProvider` 和 `ISynthesizerProvider` 键控服务，便于与其他语音服务共存切换。

通过服务端配置节 `BaiduSpeechOption` 或注册委托提供参数。每次操作读取当前配置，应用凭据变更后重新获取合成令牌。

- `AppId`、`ApiKey`：百度语音应用的数字 AppID 和 API Key。识别需开通[实时语音识别](https://cloud.baidu.com/doc/qianfan-api/s/Cmwbl4de5)。
- `SecretKey`：使用[短文本在线合成](https://cloud.baidu.com/doc/SPEECH/s/mlbxh7xie)时必填。`Speed` 范围为 0 到 15，默认 5。
- `Timeout`：识别连接或合成请求（含鉴权）的超时毫秒数，正值生效，默认 0；不限制录音和播放时长。网络超时仍然适用。

## 语音识别

注入 `IRecognizerProvider`，通过 `CreateRecognizer()` 创建独立服务。`zh-CN` 和 `en-US` 分别使用普通话和英语模型。

```csharp
await using var recognizer = recognizerProvider.CreateRecognizer();
using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));
await foreach (var (text, isFinal) in recognizer.RecognizeContinuousAsync("zh-CN", timeout.Token))
{
    if (!isFinal || string.IsNullOrWhiteSpace(text)) continue;
    // 取第一句；持续听写时只追加最终文本，中间结果仅用于预览。
    break;
}
```

`CloseAsync()` 停止录音并等待最后一句，等枚举退出后可复用该实例。提前退出枚举或取消令牌会中止会话；调用方取消时处理 `OperationCanceledException`。连续识别的错误由枚举抛出。

单次识别用 `RecognizeOnceAsync("zh-CN", "", callback, cancellationToken)`，回调接收 `RecognizerStatus` 和文本或错误详情。目标语言留空或与识别语言相同；不支持跨语言翻译。

## 语音合成

注入 `ISynthesizerProvider`，通过 `CreateSynthesizer()` 创建实例。百度使用中英文混合发音。`SynthesizerOnceAsync` 返回时播放可能尚未结束，不要提前释放实例。

```csharp
await using var synthesizer = synthesizerProvider.CreateSynthesizer();
var playback = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
await synthesizer.SynthesizerOnceAsync("欢迎使用语音服务", "zh-CN", (status, error) =>
{
    switch (status)
    {
        case SynthesizerStatus.Finished: playback.TrySetResult(); break;
        case SynthesizerStatus.Cancel: playback.TrySetCanceled(); break;
        case SynthesizerStatus.Error: playback.TrySetException(new InvalidOperationException(error)); break;
    }
    return Task.CompletedTask;
});
await playback.Task;
```

鉴权或合成请求失败时启动方法抛出异常。`SynthesizerStatus.Synthesizer` 仅表示合成完成；`Finished` 表示播放结束。调用 `CloseAsync()` 可取消请求或停止播放。每个服务实例一次只执行一个操作，组件销毁时应异步释放实例。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。
