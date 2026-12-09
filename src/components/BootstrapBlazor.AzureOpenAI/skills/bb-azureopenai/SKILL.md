---
name: bb-azureopenai
description: 随 BootstrapBlazor.AzureOpenAI NuGet 包提供的 API 参考。需要接入 Azure OpenAI 对话或图像生成服务、配置访问参数、查询相关组件或服务的公开 API，或修复相关调用错误时使用。
---

# AzureOpenAI API 参考

此 skill 随 `BootstrapBlazor.AzureOpenAI` NuGet 包分发，用于接入 Azure OpenAI 对话和图像生成服务。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的组件和服务，再按需读取对应的 API 文档：

- [IAzureOpenAIFactory](references/components/IAzureOpenAIFactory.txt)
- [IAzureOpenAIChatService](references/components/IAzureOpenAIChatService.txt)
- [IAzureOpenAIImageService](references/components/IAzureOpenAIImageService.txt)
- [IAzureMaiImageService](references/components/IAzureMaiImageService.txt)
- [BootstrapBlazorAzureOpenAIServiceExtensions](references/components/BootstrapBlazorAzureOpenAIServiceExtensions.txt)

从 11.1.0 起，`AddBootstrapBlazorAzureOpenAIService` 注册 `IAzureOpenAIFactory` 和配置选项，不再直接注册聊天、Azure OpenAI 图像及 MAI 图像服务。升级时，将直接注入的服务改为从工厂创建，并将旧的 `Chat`、`AzureImage`、`MaiImage` 子节迁移为带 `Name` 的数组项。

在 `Program.cs` 中注册：

```csharp
builder.Services.AddBootstrapBlazorAzureOpenAIService();
```

在 `appsettings.json` 中配置 `AzureOpenAIOptions` 数组。工厂的 `name` 参数必须与数组项中的 `Name` 完全匹配，区分大小写：

```json
{
  "AzureOpenAIOptions": [
    {
      "Name": "chat",
      "Endpoint": "<Endpoint>",
      "Key": "<key>",
      "DeploymentName": "<DeploymentName>"
    }
  ]
}
```

每个数组项须包含 `Name`、`Endpoint`、`Key` 和 `DeploymentName`。生产环境应通过安全的配置提供程序设置 `Key`，不要将密钥提交到源码。

工厂在 `name` 为 `null`、空字符串或仅含空白字符时抛出 `ArgumentException`，找不到同名配置时抛出 `InvalidOperationException`。如果找到配置，但 `Endpoint`、`Key` 或 `DeploymentName` 缺失或为空，则在首次调用聊天或图像生成方法时才抛出 `InvalidOperationException`。

在 Razor 组件中注入工厂并创建聊天服务：

```razor
@using BootstrapBlazor.Components
@inject IAzureOpenAIFactory AzureOpenAIFactory

@code {
    private IAzureOpenAIChatService? _chatService;

    protected override void OnInitialized()
    {
        _chatService = AzureOpenAIFactory.CreateChatService("chat");
    }
}
```

`IAzureOpenAIFactory.CreateChatService(name)` 每次调用都会返回一个全新的聊天服务实例，多轮对话历史保存在该实例内。应在页面/会话打开时创建并持有该实例，在同一次对话中复用同一实例；页面关闭后丢弃即可，下次创建即为全新对话。

图像服务分别使用 `CreateImageService(name)` 和 `CreateMaiImageService(name)` 创建。`IAzureMaiImageService` 将配置项的 `Endpoint` 作为请求 URL，`DeploymentName` 作为请求中的 `model` 字段。MAI 返回值仅提供 `ImageBytes`（PNG），`ImageUri` 为 `null`。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。
