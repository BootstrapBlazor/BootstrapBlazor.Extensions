# BootstrapBlazor.MediaMtx.Cli

独立的 .NET CLI 工具，用于从 [GitHub](https://github.com/bluenviron/mediamtx/releases)、[GitCode](https://gitcode.com/LongbowEnterprise/mediamtx/releases) 或 [Gitee](https://gitee.com/LongbowEnterprise/mediamtx/releases) 下载、校验和缓存 MediaMTX，并将可执行文件和许可证复制到应用目录。工具包不包含 MediaMTX 二进制文件；`BootstrapBlazor.MediaMtx` 主包也不会自动安装 CLI 或下载 MediaMTX。

CLI 目标为 .NET 11：安装工具需要 .NET SDK，运行需要 .NET 11 运行时。若只有更高主版本的运行时，需另行启用运行时 roll-forward。

## 安装

全局安装后使用 `bb-mediamtx`：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli
bb-mediamtx --help
```

如需安装预览版，可在安装命令中添加 `--prerelease`。也可在宿主中维护本地工具清单；例如项目根目录的 `dotnet-tools.json`：

```json
{
  "version": 1,
  "isRoot": true,
  "tools": {
    "bootstrapblazor.mediamtx.cli": {
      "version": "11.0.4",
      "commands": ["bb-mediamtx"]
    }
  }
}
```

从包含该清单的目录还原和调用本地工具：

```powershell
dotnet tool restore --tool-manifest .\dotnet-tools.json
dotnet bb-mediamtx --help
```

清单和工具包由宿主维护；普通 NuGet restore 不会还原本地工具。以下示例使用全局工具，本地工具将 `bb-mediamtx` 替换为 `dotnet bb-mediamtx` 即可。

## 参数

```text
bb-mediamtx [--download [version]] [--copy] [--source <source>] [--rid <rid>] [--output <directory>] [--force]
bb-mediamtx --help
```

参数顺序不限；参数名、下载源和 RID 区分大小写，动作及其选项不能重复。包含 `--help` 或 `-h` 时只显示帮助。

| 参数 | 说明 |
| --- | --- |
| `--download [version]` | 检查目标 RID 的缓存，缺失或校验失败时从指定源下载并校验；不单独复制到输出目录。下载时显示资源地址和进度。可选的 `version` 指定 MediaMTX 版本，省略或为空时使用默认值 `v1.22.0`；可省略前导 `v`，每个版本使用独立缓存目录。 |
| `--copy` | 从已校验的缓存复制工具和许可证，不联网；缓存缺失或损坏时输出警告。可与 `--download` 组合。 |
| `--source <source>` | 下载源，只接受 `github.com`（默认）、`gitcode.com` 或 `gitee.com`。三者共用缓存；设置此参数不自动下载、不强制刷新缓存，也不在源之间自动回退。 |
| `--rid <rid>` | 指定目标平台。省略或显式传入空字符串时使用当前操作系统和架构。`--download --rid all` 准备全部支持平台；与 `--copy` 组合时只复制本机平台。`all` 不能单独用于复制。 |
| `--output <directory>` | 复制的输出基目录。省略时使用命令执行时的当前工作目录；相对路径也以当前工作目录为基准。仅下载时不使用此参数。 |
| `--force` | 复制时覆盖输出目录中已有的可执行文件和许可证，不强制重新下载；有效缓存仍会复用。单独 `--download` 不能与 `--force` 组合。 |
| `--help`、`-h` | 显示帮助，不执行下载或复制。 |

支持的 RID 为 `win-x64`、`linux-x64`、`linux-arm64`、`linux-arm`（ARMv7）、`osx-x64` 和 `osx-arm64`。未指定动作时，默认从缓存复制到当前目录；例如 `bb-mediamtx --rid linux-x64 --output .\publish` 等同于使用相同参数的 `--copy`。

复制到 `<输出基目录>\mediamtx-tools\<RID>`，文件为 `mediamtx.exe`（Windows）或 `mediamtx`（其他平台），以及 `LICENSE.MediaMTX`。CLI 不查找工程，也不自动推断编译或发布输出目录。

不带 `--force` 时，输出文件已存在就保留，缺少的文件才会复制。无参数或仅复制时，如果两个文件都已存在，CLI 会直接跳过，不校验缓存或输出文件内容。需要更新已有输出时使用 `--force`。

## 常用示例

准备本机平台缓存，并复制到发布目录：

```powershell
bb-mediamtx --download
bb-mediamtx --copy --output .\publish
```

下载指定版本：

```powershell
bb-mediamtx --download v1.22.0
bb-mediamtx --download v1.22.0 --copy --rid linux-x64 --output .\publish
```

使用 GitCode 或 Gitee 下载并复制：

```powershell
bb-mediamtx --download --copy --source gitcode.com --rid win-x64 --output .\publish
bb-mediamtx --download --copy --source gitee.com --rid win-x64 --output .\publish
```

准备指定平台并复制；也可以合并两个动作：

```powershell
bb-mediamtx --download --rid linux-arm64
bb-mediamtx --copy --rid linux-arm64 --output .\publish

bb-mediamtx --download --copy --rid linux-arm64 --output .\publish
```

预热全部平台缓存，或者预热全部平台并只复制本机平台：

```powershell
bb-mediamtx --download --rid all
bb-mediamtx --download --copy --rid all --output .\publish
```

覆盖目标平台已有工具和许可证：

```powershell
bb-mediamtx --copy --rid linux-arm64 --output .\publish --force
```

## 缓存和故障排查

CLI 默认使用 MediaMTX `v1.22.0`，可通过 `--download <version>` 指定其他版本；省略版本时使用该默认值。缓存位于本机应用数据目录下的 `BootstrapBlazor\mediamtx\<version>\<RID>`，按版本区分，不同下载源、构建和发布共用。下载通过所选源的发布 API 获取同名附件及 SHA-256，校验后只提取可执行文件和许可证，不使用压缩包中的 `mediamtx.yml`。有效缓存会校验后复用；下载进度在可获取文件大小时显示百分比，否则显示已下载字节数。

GitHub 使用 `bluenviron/mediamtx`，GitCode 和 Gitee 使用 `LongbowEnterprise/mediamtx`。所选源必须提供目标平台附件和 SHA-256；缺失时输出警告，不自动切换到其他源。`--copy` 即使指定下载源也不会联网。

`--download --rid all` 逐个平台处理，某个平台失败会输出警告并继续；其他模式处理指定或本机平台。参数、下载、校验、复制失败或取消时 CLI 输出警告，但仍以成功状态退出，以免阻断宿主构建或发布。因此不能只依据退出码判断是否部署成功，应检查警告及目标文件。

离线构建前需在有网络时准备目标 RID 的缓存，并提前安装 CLI。若复制时提示缓存缺失或损坏，先用相同 RID 执行 `--download`。如需更新已经存在的输出文件，复制时添加 `--force`；它不强制重新下载。

在 Linux/macOS 上安装时会设置可执行权限；从 Windows 跨平台复制后，需在目标机器上设置执行权限。`--force` 不能绕过文件占用或权限限制。

## 宿主构建与发布

CLI 不读取或修改工程，不创建或更新工具清单，也不生成构建规则或 `.targets` 文件。宿主负责还原工具，并在构建或发布后调用 CLI；应用仍需引用 `BootstrapBlazor.MediaMtx` 并调用 `AddMediaMtxService()`。

例如先发布，再从缓存复制目标平台的工具：

```powershell
dotnet publish .\MyApp.csproj -r linux-x64 --self-contained false --output .\publish
dotnet bb-mediamtx --download --rid linux-x64
dotnet bb-mediamtx --copy --rid linux-x64 --output .\publish
```

从 MSBuild 调用时，若 `MediaMtxRidArgument` 只包含 RID 值，可使用 `--rid "$(MediaMtxRidArgument)"`；属性为空时使用本机 RID。Build 和 Publish 输出目录需通过 `--output` 显式指定，例如 `--output "$([MSBuild]::EnsureTrailingSlash('$(TargetDir)'))."` 或 `--output "$([MSBuild]::EnsureTrailingSlash('$(PublishDir)'))."`。末尾的 `.` 可避免 Windows 目录末尾反斜杠转义结束引号。宿主维护的构建规则应跳过 IDE 设计时构建。

`dotnet publish --no-build` 仍可通过宿主的 Publish Target 调用 CLI；单文件发布时工具仍作为外部文件保留。切换 MediaMTX 版本（升级 CLI 默认版本或使用 `--download <version>`）后，已有输出文件不会自动覆盖，应使用 `--force`。

## 源码开发

源码开发时先手动打包 CLI，并通过 `dotnet tool restore --tool-manifest .\dotnet-tools.json --add-source <本地包目录>` 还原工具。全局安装本地预览包时可使用：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease --add-source <本地包目录>
```

CLI 实现变更时需递增包版本并同步工具清单；同版本 NuGet 包视为不可变，不能依赖覆盖本地安装包来更新已还原的 CLI。
