# BootstrapBlazor.MediaMtx.Cli

独立的轻量 .NET CLI 工具，负责部署 MediaMTX 可执行文件和许可证。按目标 RID 复用本机缓存，必要时从 [MediaMTX GitHub Releases](https://github.com/bluenviron/mediamtx/releases) 下载并校验，再复制到当前工作目录的 `mediamtx-tools\<RID>`。NuGet 工具包不内置 MediaMTX 二进制文件。需要 .NET 8 或更高版本。

## 使用

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease
```

在编译或发布后的应用目录执行，自动识别本机平台并复制工具：

```powershell
bb-mediamtx
```

也支持宿主手动维护的根目录 `dotnet-tools.json` 工具清单，不使用 `.config` 目录。例如：

```json
{
  "version": 1,
  "isRoot": true,
  "tools": {
    "bootstrapblazor.mediamtx.cli": {
      "version": "11.0.0-beta15",
      "commands": ["bb-mediamtx"]
    }
  }
}
```

以下示例假定应用已发布到仓库根目录下的 `.\publish`。本地工具使用 `dotnet bb-mediamtx` 调用，不需要全局安装：

```powershell
dotnet tool restore --tool-manifest .\dotnet-tools.json
Push-Location .\publish
dotnet bb-mediamtx --rid linux-arm64
Pop-Location
```

CLI 支持无参数部署、`--rid` 和 `--force`，准备固定版本 MediaMTX `1.21.4`，复制到当前目录的 `mediamtx-tools\<RID>`。跨平台部署通过 `--rid` 指定目标平台，不需要工程文件：

```powershell
bb-mediamtx --rid linux-arm64
```

强制覆盖已有工具和许可证，可与 `--rid` 组合，参数顺序不限：

```powershell
bb-mediamtx --force
bb-mediamtx --rid linux-arm64 --force
```

支持 `win-x64`、`linux-x64`、`linux-arm64`、`linux-arm`（ARMv7）、`osx-x64` 和 `osx-arm64`。该工具只部署 MediaMTX，不增加核心包引用；应用仍需引用 `BootstrapBlazor.MediaMtx` 并调用 `AddMediaMtxService()`。

## 宿主构建与发布

- 通过 GitHub 发布 API 选择资源，验证 SHA-256 后只解压可执行文件和许可证，不使用压缩包内的 `mediamtx.yml`。
- CLI 不读取或修改工程，不创建或更新工具清单，不生成、导入、迁移或清理构建规则和 `.targets` 文件。
- 构建、发布调用由宿主维护：先执行 `dotnet tool restore` 还原根目录 `dotnet-tools.json` 中的 CLI，再在 `TargetDir`、`PublishDir` 中执行 `dotnet bb-mediamtx`；跨平台传入 `--rid`。普通 NuGet restore 不会自动还原 .NET 本地工具，也不下载 MediaMTX。
- 默认先检查当前目录的 `mediamtx-tools\<RID>`：可执行文件和许可证都存在时立即结束，不读取文件内容、不校验缓存、不下载或覆盖。缺少文件时只补齐缺失文件，已有文件保持不变。`--force` 跳过输出存在性判断，校验或准备缓存后覆盖两个输出文件，用于升级或修复；有效缓存仍可复用，不强制重新下载。
- 默认缓存位于本机应用数据目录的 `BootstrapBlazor\mediamtx\v<version>\<RID>`，构建和发布共用。输出缺文件或指定 `--force` 时检查缓存；缓存有效时校验并复用，不访问 GitHub，缓存缺失、记录损坏或校验失败时才下载。按缓存项加锁，临时解压并在完成后写入安装记录；损坏的 JSON 记录会先输出诊断，不静默跳过。
- 宿主的 `dotnet publish --no-build` 仍可通过 Publish Target 调用 CLI；单文件发布时工具仍作为外部文件保留。这不是 CLI 的 `publish` 子命令。
- 默认 MediaMTX 版本和缓存位置由 CLI 固定，输出位置由工作目录决定。升级默认版本时更新 CLI 包，并在已有输出目录执行 `--force`，否则默认存在性检查会保留旧工具。
- 使用 `dotnet tool restore --add-source` 添加私有或本地 CLI 包源。工具包和清单由宿主提前准备，不由 CLI 生成。
- 宿主应在实际构建、发布时调用 CLI，跳过 IDE 设计时构建；应用运行时不下载。输出缺文件或使用 `--force` 且缓存无效时会联网，下载、校验或还原失败通过非零退出码报告。`--force` 不绕过操作系统的权限和文件占用限制，必要时先停止使用该工具的应用。
- 在 Linux/macOS 上安装时自动设置可执行权限。从 Windows 跨平台发布后，需要在目标机器上设置执行权限。

CI 使用提交的工具清单和宿主维护的调用规则：

```powershell
dotnet publish .\MyApp.csproj -r linux-x64 --self-contained false
```

离线构建需要预先准备 CLI 包，并在有网络时于空的输出目录执行 `bb-mediamtx` 或 `bb-mediamtx --rid <RID>` 预热默认缓存，避免已有输出直接跳过准备。输出缺文件时，有效缓存不访问 GitHub；缓存无效会尝试下载，下载失败通过非零退出码报告。

## 源码开发

源码开发时先手动打包 CLI，并通过 `dotnet tool restore --tool-manifest .\dotnet-tools.json --add-source <本地包目录>` 还原工具。CLI 不向宿主工程添加打包或包源配置。全局安装本地预览包时仍需 `--prerelease`：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease --add-source <本地包目录>
```

CLI 实现变更时需递增包版本并同步工具清单；同版本 NuGet 包视为不可变，不能依赖覆盖本地安装包来更新已还原的 CLI。
