---
name: bb-azureopenai
description: 随 BootstrapBlazor.AzureOpenAI NuGet 包提供的 API 参考。需要接入 Azure OpenAI 对话服务、查询相关组件或服务的公开 API，或修复相关调用错误时使用。
---

# AzureOpenAI API 参考

此 skill 随 `BootstrapBlazor.AzureOpenAI` NuGet 包分发，用于接入 Azure OpenAI 对话服务。参考文档从打包时的工程源码生成。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的组件和服务，再按需读取对应的 API 文档：

- [IAzureOpenAIService](references/components/IAzureOpenAIService.txt)

以文档中的参数、事件回调和公开方法签名为准；需要服务注册时，检查对应文档中的注册说明。不要将其他包中名称相似的组件或服务混用。

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。

文档仅分析当前工程源码，外部基类和 Razor `@code` 中的成员可能未收录。需要继承成员、配套类型或未收录的注册方式时，应查询项目实际引用版本的源码或资料；资料不可用时说明缺失，不要猜测。

此 skill 为只读参考资料，不包含脚本。

## 配置多个模型

在配置文件中通过 `AzureOpenAIProviders` 数组配置部署：

```json
{
  "AzureOpenAIProviders": [
    {
      "Name": "AzureOpenAIChat",
      "AzureOpenAIOption": {
        "Endpoint": "<Endpoint>",
        "Key": "<key>",
        "DeploymentName": "<DeploymentName>"
      }
    },
    {
      "Name": "AzureOpenAIImage",
      "AzureOpenAIOption": {
        "Endpoint": "<Endpoint>",
        "Key": "<key>",
        "DeploymentName": "<DeploymentName>"
      }
    }
  ]
}
```

每个提供者可以使用不同的端点和密钥；密钥应从环境变量或密钥存储读取。注册服务：

```csharp
builder.Services.AddBootstrapBlazorAzureOpenAIService();
```

`IAzureOpenAIService` 和不指定名称的工厂方法使用数组第一项。注入 `IAzureOpenAIClientFactory` 可按名称选择提供者并使用 Azure SDK：

```csharp
var chatClient = factory.GetChatClient("AzureOpenAIChat");
var imageClient = factory.GetImageClient("AzureOpenAIImage");
var image = await imageClient.GenerateImageAsync("A landscape");
```

未配置提供者数组时，无名称调用仍使用原有的 `AzureOpenAIOption` 配置。名称不区分大小写；名称为空、重复、不存在或配置不完整时会抛出异常。
