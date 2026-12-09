---
name: bb-azureopenai
description: 随 BootstrapBlazor.AzureOpenAI NuGet 包提供的 API 参考。需要接入 Azure OpenAI 对话或图像生成服务、配置访问参数、查询相关组件或服务的公开 API，或修复相关调用错误时使用。
---

# AzureOpenAI API 参考

此 skill 随 `BootstrapBlazor.AzureOpenAI` NuGet 包分发，用于接入 Azure OpenAI 对话和图像生成服务。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的组件和服务，再按需读取对应的 API 文档：

- [IAzureOpenAIChatService](references/components/IAzureOpenAIChatService.txt)
- [IAzureOpenAIImageService](references/components/IAzureOpenAIImageService.txt)
- [IAzureMaiImageService](references/components/IAzureMaiImageService.txt)
- [BootstrapBlazorAzureOpenAIServiceExtensions](references/components/BootstrapBlazorAzureOpenAIServiceExtensions.txt)

使用 `AddBootstrapBlazorAzureOpenAIService` 注册聊天服务、图像服务及配置选项。以 API 文档中的公开方法签名为准，不要将其他包中名称相似的服务混用。

`appsettings.json` 通过 `AzureOpenAIOptions` 数组配置。使用 `IAzureOpenAIFactory` 创建服务时，`name` 参数必须与数组项中的 `Name` 完全匹配：

```json
{
  "AzureOpenAIOptions": [
    {
      "Name": "<configuration name>",
      "Endpoint": "<Endpoint>",
      "Key": "<key>",
      "DeploymentName": "<DeploymentName>"
    }
  ]
}
```

每个数组项须包含 `Name`、`Endpoint`、`Key` 和 `DeploymentName`。`Name` 未匹配时，工厂会抛出 `InvalidOperationException`；其他必填项缺失时，会在首次调用服务时抛出包含配置路径的 `InvalidOperationException`。

`IAzureMaiImageService` 将配置项的 `Endpoint` 作为请求 URL，`DeploymentName` 作为请求中的 `model` 字段。MAI 返回值仅提供 `ImageBytes`（PNG），`ImageUri` 为 `null`。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。
