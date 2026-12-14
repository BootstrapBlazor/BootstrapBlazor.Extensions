# 依赖说明

排查依赖源码、添加或更新依赖前必须读取本文件，并遵守根 `AGENTS.md`。

## 依赖源码

以下列出部分工程的主要依赖源码：

- `BootstrapBlazor.DriverJs`：[driver.js](https://github.com/nilbuild/driver.js)
- `BootstrapBlazor.Dom2Image`：[SnapDOM](https://github.com/zumerlab/snapdom)
- `BootstrapBlazor.TableExport`：[MiniExcel](https://github.com/mini-software/MiniExcel)
- `BootstrapBlazor.Html2Pdf`：[PuppeteerSharp](https://github.com/hardkoded/puppeteer-sharp)
- `BootstrapBlazor.EmbedPDF`：[EmbedPDF](https://github.com/embedpdf/embed-pdf-viewer)
- `BootstrapBlazor.CodeEditor`：[Monaco Editor](https://github.com/microsoft/monaco-editor)

排查依赖问题时先确认所属项目，再查阅对应源码，不要仅根据调用方式猜测 API。具体版本及发布产物来源以项目配置和 [bb-update](../../.agents/skills/bb-update/SKILL.md) 为准。

## 依赖变更约束

- 不主动引入新 NuGet 包，优先使用项目已有能力。
- 不修改 `Directory.Packages.props`，除非说明原因。
- 必要的依赖变更应说明用途、兼容性及对组件工程、示例工程的影响。
