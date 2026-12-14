---
name: bb-azuretranslator
description: 随 BootstrapBlazor.AzureTranslator NuGet 包提供的 API 参考。需要接入 Azure 文本翻译服务、查询相关组件或服务的公开 API，或修复相关调用错误时使用。
---

# AzureTranslator API 参考

此 skill 随 `BootstrapBlazor.AzureTranslator` NuGet 包分发，用于接入 Azure 文本翻译服务。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的组件和服务，再按需读取对应的 API 文档：

- [IAzureTranslatorService](references/components/IAzureTranslatorService.txt)

## 请求配置与错误处理

通过 `AddBootstrapBlazorAzureTranslator` 配置 `AzureTranslatorOption`。`Key` 和 `Region` 必须填写；`Timeout` 以毫秒为单位，正值限制单次翻译请求的总时长，`0` 或负值不设置总超时（SDK 的网络超时仍然有效）。

翻译请求因配置的总超时取消时抛出 `TimeoutException`；调用方通过 `CancellationToken` 取消时传播取消异常。Azure 请求失败时记录状态码并传播 `Azure.RequestFailedException`，不再返回空列表；从旧版本升级的调用方应处理该异常。未配置 `Key` 或 `Region` 时抛出 `InvalidOperationException`。

服务复用翻译客户端，每次请求读取当前配置；`Key` 或 `Region` 变化后，后续请求使用新客户端，`Timeout` 变化应用于后续请求。

以文档中的参数、事件回调和公开方法签名为准；需要服务注册时，检查对应文档中的注册说明。不要将其他包中名称相似的组件或服务混用。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。
