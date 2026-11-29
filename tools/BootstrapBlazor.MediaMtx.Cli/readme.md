# BootstrapBlazor.MediaMtx.Cli

轻量 .NET CLI 工具，从 [MediaMTX GitHub Releases](https://github.com/bluenviron/mediamtx/releases) 下载工具并配置工程的编译、发布复制。NuGet 工具包不内置 MediaMTX 二进制文件，无需引用六个平台包。需要 .NET 8 或更高版本。

## 使用

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease
```

在包含一个 `.csproj` 的工程目录执行：

```powershell
bb-mediamtx install
```

也支持本地工具清单：

```powershell
dotnet new tool-manifest
dotnet tool install BootstrapBlazor.MediaMtx.Cli --prerelease
dotnet tool run bb-mediamtx -- install
```

`install` 用于首次接入，默认选择最新稳定版并将解析出的版本固定到工程。建议显式指定版本；`--rid` 可预热其他平台缓存，不固定后续发布的 RID：

```powershell
bb-mediamtx install --project .\MyApp.csproj --rid linux-arm64 --version 1.21.4
dotnet publish .\MyApp.csproj -r linux-arm64 --self-contained false
```

支持 `win-x64`、`linux-x64`、`linux-arm64`、`linux-arm`（ARMv7）、`osx-x64` 和 `osx-arm64`。目录内有多个工程时必须指定 `--project`。该工具只部署 MediaMTX，不增加核心包引用；应用仍需引用 `BootstrapBlazor.MediaMtx` 并调用 `AddMediaMtxService()`。

## 自动构建与发布

- 通过 GitHub 发布 API 选择资源，验证 SHA-256 后只解压可执行文件和许可证，不使用压缩包内的 `mediamtx.yml`。
- `install` 在工程根目录生成固定的 `MediaMtx.targets`，合并 `.config\dotnet-tools.json` 本地工具清单，向工程添加导入和 `MediaMtxVersion`。这些配置文件与工程一起提交；构建期间不生成配置或修改工程。
- 新清单默认允许继承父目录的工具，已有清单的配置不重写。工程另有工具还原步骤时，应显式指定各自的清单，避免新增清单改变默认还原范围。
- 后续直接执行 `dotnet build` / `dotnet publish`。MSBuild 显式调用 `dotnet tool restore` 还原清单中固定版本的 CLI，再执行 `prepare`。普通 NuGet restore 不会自动还原 .NET 本地工具，也不下载 MediaMTX。
- 默认缓存位于 `obj\mediamtx\v<version>\<RID>`，按版本和平台隔离。缓存有效时先验证文件并直接返回，不访问 GitHub；工具缺失或损坏时才下载。按缓存项加锁，临时解压并在完成后写入安装记录，避免并行安装相互覆盖。
- MSBuild 使用标准文件项与 `PreserveNewest`，只将当前目标 RID 的可执行文件和许可证复制到输出、发布目录的 `mediamtx-tools\<RID>`。支持 `publish --no-build`，单文件发布时工具仍作为外部文件保留。
- `MediaMtxVersion` 是固定版本的 MSBuild 属性，不属于应用的 `appsettings.json`。自动构建不接受 `latest`；升级时显式修改该属性。CLI 版本由本地工具清单固定。
- 可设置 `MediaMtxCacheDirectory` 共享缓存，设置 `MediaMtxCliSource` 添加私有或本地 CLI 包源。缓存放在默认已忽略的 `obj` 中，不需要生成工具目录的 `.gitignore`。
- IDE 设计时构建不执行工具准备；应用运行时也不下载。首次缺缓存时，实际构建或发布会联网，下载、校验或还原失败会中止构建。
- 在 Linux/macOS 上安装时自动设置可执行权限。从 Windows 跨平台发布后，需要在目标机器上设置执行权限。

CI 使用提交的工具清单和构建规则即可：

```powershell
dotnet publish .\MyApp.csproj -r linux-x64 --self-contained false
```

离线构建需要预先准备 CLI 包及对应版本/RID 的工具缓存。设置 `MediaMtxAutoDownload=false` 禁止 MediaMTX 下载；缓存无效时明确报错，不静默跳过。

## 独立准备缓存

构建调用的命令也可手动执行，不读取或修改 `.csproj`：

```powershell
bb-mediamtx prepare --directory .\obj\mediamtx --version 1.21.4 --rid linux-x64
bb-mediamtx prepare --directory .\obj\mediamtx --version 1.21.4 --rid linux-x64 --offline
```

`prepare` 必须指定缓存目录和固定版本；不接受 `latest`。`--offline` 只允许使用完整且校验成功的缓存。

当前源码开发尚未依赖公开发布的 CLI 包：BB Server 通过 `MediaMtxCliProject` 指向 CLI 工程，在源文件更新或本地包缺失时先打包到 `obj\mediamtx-cli-packages`，再从该包源还原本地工具。正式消费使用已发布的包源，不需要该属性。

CLI 实现变更时需递增包版本，并同步工具清单与 `MediaMtxCliVersion`；同版本 NuGet 包视为不可变，不能依赖覆盖本地安装包来更新已还原的 CLI。
