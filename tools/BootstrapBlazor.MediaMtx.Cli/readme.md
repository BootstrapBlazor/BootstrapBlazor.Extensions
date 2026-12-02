# BootstrapBlazor.MediaMtx.Cli

独立的轻量 .NET CLI 工具，负责部署 MediaMTX 可执行文件和许可证。通过 `--download` 按目标 RID 从 [MediaMTX GitHub Releases](https://github.com/bluenviron/mediamtx/releases) 下载并校验缓存，再复制到输出目录的 `mediamtx-tools\<RID>`。NuGet 工具包不内置 MediaMTX 二进制文件。需要 .NET 11 或更高版本。

## 使用

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease
```

先准备缓存，再在编译或发布后的应用目录复制工具：

```powershell
bb-mediamtx --download
Push-Location .\publish
bb-mediamtx --copy
Pop-Location
```

`--download` 只检查或下载缓存，不写入当前目录；未传 `--rid` 时准备当前平台，传入具体 RID 时准备指定平台，传入 `--rid all` 时准备全部支持平台。下载时显示进度，有文件大小时显示百分比，否则显示已下载字节数；准备全部平台时，单个平台失败会输出警告并继续处理其他平台。
`--copy` 只从已校验的缓存复制，不联网；缓存缺失或损坏时先执行 `--download`。两个参数可组合使用。
CLI 失败或取消时输出警告并以成功状态退出，不阻断宿主构建或发布；需检查警告并确认工具已部署。
也支持宿主手动维护的根目录 `dotnet-tools.json` 工具清单。例如：

```json
{
  "version": 1,
  "isRoot": true,
  "tools": {
    "bootstrapblazor.mediamtx.cli": {
      "version": "11.0.1-beta01",
      "commands": ["bb-mediamtx"]
    }
  }
}
```

以下示例假定应用已发布到仓库根目录下的 `.\publish`。本地工具使用 `dotnet bb-mediamtx` 调用，不需要全局安装：

```powershell
dotnet tool restore --tool-manifest .\dotnet-tools.json
dotnet bb-mediamtx --download --rid linux-arm64
Push-Location .\publish
dotnet bb-mediamtx --copy --rid linux-arm64
Pop-Location
```

无参数时从已校验的缓存复制缺失文件；缓存缺失或损坏时先执行 `--download`。`--rid` 指定目标平台，未传或显式传入空值时使用当前系统和架构。`--download --rid all` 准备全部平台；组合 `--download --copy --rid all` 时准备全部平台，但只复制当前平台。`all` 不能单独用于复制。`--output` 指定输出基目录，省略时使用当前工作目录；相对路径相对于当前工作目录。固定 MediaMTX 版本为 `1.21.4`，工具复制到输出基目录的 `mediamtx-tools\<RID>`。单独 `--download` 不复制文件，`--output` 对其无影响。

```powershell
bb-mediamtx --download --copy --rid linux-arm64 --output .\publish
```

强制覆盖已有工具和许可证，可与 `--rid` 组合，参数顺序不限：

```powershell
bb-mediamtx --copy --force
bb-mediamtx --copy --rid linux-arm64 --force
```

支持 `win-x64`、`linux-x64`、`linux-arm64`、`linux-arm`（ARMv7）、`osx-x64` 和 `osx-arm64`。该工具只部署 MediaMTX，不增加核心包引用；应用仍需引用 `BootstrapBlazor.MediaMtx` 并调用 `AddMediaMtxService()`。

## 宿主构建与发布

- 通过 GitHub 发布 API 选择资源，验证 SHA-256 后只解压可执行文件和许可证，不使用压缩包内的 `mediamtx.yml`。
- CLI 不读取或修改工程，不创建或更新工具清单，不生成、导入、迁移或清理构建规则和 `.targets` 文件。
- 构建、发布调用由宿主维护：先执行 `dotnet tool restore` 还原 CLI，再使用 `--output "$([MSBuild]::EnsureTrailingSlash('$(TargetDir)'))."` 或 `--output "$([MSBuild]::EnsureTrailingSlash('$(PublishDir)'))."` 指定目录；末尾的 `.` 可避免 Windows 上目录末尾反斜杠转义结束引号。跨平台使用 `--rid "$(MediaMtxRidArgument)"` 传入 RID 值，属性为空时使用本机 RID。普通 NuGet restore 不会自动还原 .NET 本地工具，也不下载 MediaMTX。
- 无参数或仅 `--copy` 时先检查输出目录的 `mediamtx-tools\<RID>`：可执行文件和许可证都存在时立即结束，不读取文件内容、不校验缓存、不下载或覆盖；缺少文件时只补齐缺失文件。`--force` 跳过输出存在性判断，覆盖两个输出文件；有效缓存仍可复用，不强制重新下载。单独 `--download` 不能与 `--force` 组合。
- 默认缓存位于本机应用数据目录的 `BootstrapBlazor\mediamtx\v<version>\<RID>`，构建和发布共用。`--download` 校验有效缓存并复用，缺失或损坏时下载；`--copy` 和无参数模式在缓存缺失或校验失败时输出警告，不会下载。按缓存项加锁，临时解压并在完成后写入安装记录；损坏的 JSON 记录会先输出诊断。
- 宿主的 `dotnet publish --no-build` 仍可通过 Publish Target 调用 CLI；单文件发布时工具仍作为外部文件保留。这不是 CLI 的 `publish` 子命令。
- 默认 MediaMTX 版本和缓存位置由 CLI 固定；输出位置由 `--output` 或工作目录决定。升级默认版本时更新 CLI 包，并在已有输出目录执行 `--force`，否则默认存在性检查会保留旧工具。
- 使用 `dotnet tool restore --add-source` 添加私有或本地 CLI 包源。工具包和清单由宿主提前准备，不由 CLI 生成。
- 宿主可在构建、发布后手动调用 CLI，必要时将操作纳入宿主维护的构建规则并跳过 IDE 设计时构建。MediaMtx 服务运行时不安装 CLI 或下载工具。参数、下载、校验或复制失败以及取消时输出警告，但退出码仍为零。`--force` 不绕过操作系统的权限和文件占用限制，必要时先停止使用该工具的应用。
- 在 Linux/macOS 上安装时自动设置可执行权限。从 Windows 跨平台发布后，需要在目标机器上设置执行权限。

宿主可先发布，再复制目标 RID 的缓存：

```powershell
dotnet publish .\MyApp.csproj -r linux-x64 --self-contained false --output .\publish
dotnet bb-mediamtx --download --rid linux-x64
dotnet bb-mediamtx --copy --rid linux-x64 --output .\publish
```

离线构建需要预先准备 CLI 包，并在有网络时执行 `bb-mediamtx --download --rid <RID>` 预热对应缓存，再在输出目录执行 `--copy`。

## 源码开发

源码开发时先手动打包 CLI，并通过 `dotnet tool restore --tool-manifest .\dotnet-tools.json --add-source <本地包目录>` 还原工具。CLI 不向宿主工程添加打包或包源配置。全局安装本地预览包时仍需 `--prerelease`：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease --add-source <本地包目录>
```

CLI 实现变更时需递增包版本并同步工具清单；同版本 NuGet 包视为不可变，不能依赖覆盖本地安装包来更新已还原的 CLI。
