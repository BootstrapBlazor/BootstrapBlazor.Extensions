---
name: bb-azurespeech
description: 随 BootstrapBlazor.AzureSpeech NuGet 包提供的 API 参考。需要接入 Azure 语音识别与语音合成、配置访问参数、查询相关服务注册 API，或修复相关调用错误时使用。
---

# AzureSpeech API 参考

此 skill 随 `BootstrapBlazor.AzureSpeech` NuGet 包分发，用于接入 Azure 语音识别与语音合成。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的注册扩展，再按需读取对应的 API 文档：

- [ServiceCollectionExtensions](references/components/ServiceCollectionExtensions.txt)

## 服务注册与配置

`AddBootstrapBlazorAzureSpeech` 用于注册 `IRecognizerProvider`、`ISynthesizerProvider` 及 `AzureSpeechOption` 配置选项。在 .NET 8 及以上版本中，还会以 `"BootstrapBlazor.AzureSpeech"` 为键同时注册 `IRecognizerProvider` 和 `ISynthesizerProvider` 键控服务，便于与其他语音服务共存切换。

在 `Program.cs` 中注册：

```csharp
builder.Services.AddBootstrapBlazorAzureSpeech();
```

可通过 `appsettings.json` 中的 `AzureSpeechOption` 节或 `AddBootstrapBlazorAzureSpeech` 的配置委托设置 `AzureSpeechOption`：

- `Key`：Azure Speech 资源的订阅密钥（必填，生产环境应通过安全配置提供程序设置，不要提交到源码）。
- `EndPoint`：Azure Speech 资源的绝对 HTTPS 终结点 URL（必填）。
- `SpeechSynthesisVoiceName`：语音合成使用的声音名称（可选）。
- `Timeout`：令牌请求超时时长（毫秒）；小于或等于 0 时使用默认值。

`Key` 为空或 `EndPoint` 不是有效绝对 HTTPS URL 时，会在首次获取令牌时抛出 `InvalidOperationException`。

## 服务使用

在组件或服务中注入 `IRecognizerProvider` 或 `ISynthesizerProvider`，通过 `CreateRecognizer()` / `CreateSynthesizer()` 创建对应服务实例。每次调用均返回新实例，并实现 `IAsyncDisposable`，使用完毕或组件销毁时应调用 `DisposeAsync()` 释放资源。

每个网页同一时间只能运行一次语音识别，单次识别和连续识别不能并行。创建多个识别实例不会解除此限制。停止连续识别时，调用 `CloseAsync()` 并等待 `await foreach` 退出后再开始下一次识别。不同浏览器标签页可以独立识别。

每个网页同一时间只能运行一次语音合成和播放。`SynthesizerStatus.Synthesizer` 表示合成完成，播放可能仍在进行。请等待 `Finished`、`Cancel` 或 `Error`，或等待 `CloseAsync()` 完成后再开始下一次合成。语音合成与语音识别互不占用对方的名额，不同标签页可独立播放。

注册扩展类不是可注入的服务。以文档中的公开方法签名为准；外部服务接口（`IRecognizerProvider`、`IRecognizerService`、`ISynthesizerProvider`、`ISynthesizerService`）的完整成员请查阅项目实际引用版本的 BootstrapBlazor 文档或源码。不要将其他包中名称相似的组件或服务混用。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。
