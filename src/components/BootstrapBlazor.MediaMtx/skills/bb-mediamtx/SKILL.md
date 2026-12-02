---
name: bb-mediamtx
description: 提供 BootstrapBlazor.MediaMtx 的配置与 API 参考。适用于在 ASP.NET Core 中托管 MediaMTX 网关、动态管理 RTSP 摄像头，以及排查 WebRTC 播放问题。
---

# MediaMTX API 参考

此 skill 随 `BootstrapBlazor.MediaMtx` NuGet 包分发，用于在服务端托管 MediaMTX 网关并动态管理 RTSP 摄像头。参考文档从打包时的工程源码生成。
`BootstrapBlazor.MediaMtx` 是面向 .NET 6 至 .NET 11 的服务端 NuGet 包，不是 .NET Tool，也不支持独立浏览器端宿主。
`BootstrapBlazor.MediaMtx.Cli` 是另行安装、目标为 .NET 11 的 .NET Tool，用于下载和复制 MediaMTX 原生网关程序；仅安装更高版本运行时时需为 CLI 启用运行时 roll-forward。

先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的服务和选项，再按需读取对应的 API 文档。

## 注册与配置

```csharp
// 仅注册服务；不会随应用启动而安装或运行 MediaMTX：
builder.Services.AddMediaMtxService();
```

```json
{
  "MediaMtxOptions": {
    "WebRtcPort": 8889,
    "WebRtcIcePort": 8189,
    "ApiPort": 9997
  }
}
```

- `BootstrapBlazor.MediaMtx` 核心包负责网关进程生命周期和摄像头管理，不附带原生工具；`BootstrapBlazor.MediaMtx.Cli` 负责按目标 RID 准备并复制可执行文件和许可证。CLI 不读取或修改工程，不创建或更新工具清单，也不生成或清理构建规则。宿主可维护本地工具清单，手动还原 CLI 并使用 `dotnet bb-mediamtx --copy --output <输出目录>`；跨平台传入 `--rid`。
- CLI 的 `--download` 只准备缓存并在下载时显示进度；未传 `--rid` 时准备本机平台，传入具体 RID 时准备指定平台，传入 `--rid all` 时准备全部平台，单个平台失败会提示并继续处理其他平台。`--copy` 只从已校验缓存复制，不联网，未传 `--rid` 时复制本机平台。两者组合且传入 `--rid all` 时准备全部平台，只复制本机平台；`all` 不能单独用于 `--copy`。显式传入空 RID 时使用本机平台。固定版本 `1.22.0` 的缓存位于本机应用数据目录的 `BootstrapBlazor\mediamtx\v<version>\<RID>`，下载需校验 SHA-256。
- CLI 失败或取消时输出警告并以成功状态退出，不阻断宿主构建或发布；需检查警告并确认工具已部署。
- CLI 将工具和许可证部署到 `--output` 指定目录下的 `mediamtx-tools\<RID>`，默认使用当前工作目录，不自动查询工程输出目录；无参数或仅 `--copy` 时，默认两者都存在即结束，不读取内容或检查缓存，缺文件时只从缓存补齐缺失文件。升级或修复使用 `--copy --force`，校验缓存后覆盖两个输出文件，不强制重新下载。普通 NuGet restore 不下载 MediaMTX；运行时不安装 CLI 或下载工具。
- MSBuild 调用时，`MediaMtxRidArgument` 若只包含 RID 值，使用 `--rid "$(MediaMtxRidArgument)"`；若已包含 `--rid` 和 RID，则直接传入该属性。Build、Publish 输出目录需通过 `--output` 显式指定；为避免 Windows 路径末尾反斜杠转义引号，可使用 `"$([MSBuild]::EnsureTrailingSlash('$(TargetDir)'))."` 或 `"$([MSBuild]::EnsureTrailingSlash('$(PublishDir)'))."`。
- 网关按使用场景启动，不通过后台托管服务启动。HikVision 引用本包，`HikVisionWebRtc.Options` 使用 `MediaMtxCameraOptions`。组件首次交互渲染时依次调用 `IMediaMtxService.EnsureStartedAsync()` 和 `AddOrUpdateAsync()`，完成前显示黑底占位，完成后显示 iframe；预渲染不会触发。自定义服务需实现启动和登记方法。工具部署、进程管理及 Control API 请求都属于 MediaMtx 服务，组件只负责展示。
- 自管模式的 `EnsureStartedAsync` 使用文件锁协调同一用户的宿主，核对进程身份、配置指纹及 API 认证后复用网关；配置不同则报错，不终止已有进程。工具缺失时抛出异常，需手动部署后重试。网关就绪最多等待 10 秒；取消或失败抛出异常，后续可重试。
- `UseExternalGateway` 默认 `false`；设为 `true` 时连接独立部署的本机网关，只访问 `http://127.0.0.1:<ApiPort>/v3/`。通过 `ExternalApiUserName`（默认 `gateway`）和安全配置源中的 `ExternalApiPassword` 进行 HTTP Basic 认证。外部网关必须自行配置监听、API 权限、WebRTC、ICE 和播放鉴权；本服务不启动、停止或修改其进程配置。
- 外部模式每次 `EnsureStartedAsync` 检查 Control API；首次连接、检测到网关启动时间变化或连接失败后的重连会通过 API 新增或更新 `Cameras` 中的路径，忽略值中的 `Path` 和 `PlayUrl`。多个宿主须协调路径，更新会影响所有观看者；登记失败或取消不回滚已完成的变更。其他动态配置需由宿主自行恢复。自管模式遗留进程的随机密码不可供新宿主接管。
- `MediaMtxPath` 默认为应用目录下的 `mediamtx-tools\<平台-架构>\<可执行文件>`，例如 `mediamtx-tools\win-x64\mediamtx.exe`；可通过配置指定其他路径，相对路径以应用目录为基准。在 Linux/macOS 上执行 CLI 会自动设置执行权限；从 Windows 跨平台发布后需在目标机器设置执行权限。
- `AddMediaMtxService` 同时注册默认进程启动器和主服务，从 `MediaMtxOptions` 配置节绑定选项，也支持通过 `configureOptions` 回调覆盖选项。默认服务使用 `IOptions<MediaMtxOptions>`，配置变更后需重启应用。自行实现 `IMediaMtxProcessLauncher` 时，在调用 `AddMediaMtxService` 前注册该接口，默认启动器不会覆盖已有注册；启动器使用服务提供的 `ProcessStartInfo` 启动并返回进程，服务负责就绪探测和清理。不支持的操作系统或系统架构会记录警告，并由 `EnsureStartedAsync` 调用报告启动失败。
- WebRTC 页面和 Control API 分别使用 TCP 端口 8889、9997，ICE 使用 UDP 端口 8189；HTTP 与 Control API 端口应不同。
- `MediaMtxOptions:Cameras` 是以播放路径为键的静态摄像头字典，值提供 `RtspUrl` 和可选的 `UserName`、`Password`；自管网关启动时或首次连接外部网关时自动配置，无需手动调用 `AddOrUpdateAsync`。密码可通过 User Secrets 提供；环境变量（如 `MediaMtxOptions__Cameras__hikvision__Password`）可能被 MediaMTX 子进程继承，需评估访问权限。自管网关配置变更需先停止旧网关。
- 自管模式的 MediaMTX 配置由服务生成，不支持用户提供的 MediaMTX JSON 配置文件。YAML 保存在当前用户私有目录，不含摄像头源地址；就绪探测使用已认证的 Control API 请求，不依赖子进程日志。外部网关由部署方配置。
- 工具缺失、启动或就绪探测失败时默认实现向 `EnsureStartedAsync` 调用方抛出异常；服务不会安装工具，后续调用可重试。网关未运行时，有效的摄像头登记和删除调用抛出 `InvalidOperationException`。
- 自管网关在宿主正常或异常退出后继续运行；停止或更改配置前确认网关 PID，再手动停止对应进程，其他观看者会中断。进程身份、配置指纹和 API 密码保存在当前用户私有的本机应用数据目录 `BootstrapBlazor\mediamtx-gateways`；同一用户及特权管理员可能读取，不要共享或提交。无共享记录的旧版本网关、手动实例及其他用户实例不会被接管，端口占用时需自行处理。网关退出后再次调用 `EnsureStartedAsync` 可尝试重启；动态摄像头需重新登记。
- 本包只支持 MediaMTX，不支持其他 RTSP 转流工具。

## 摄像头管理

在服务端（如 Interactive Server 页面）注入 `IMediaMtxService`：

- 调用方应校验唯一播放路径 `MediaMtxCameraOptions.Path`：建议以小写字母开头，只允许小写字母、数字和连字符，最长 63 个字符，排除 `all`。默认服务仅检查动态登记的路径非空；删除时传入已登记的路径。
- 默认服务要求 `RtspUrl` 为不含用户信息且包含主机名的绝对 RTSP/RTSPS 地址；建议显式指定端口和流路径，不要在查询字符串中放置凭据。`UserName`、`Password` 使用未编码的原始值；没有用户名时密码会被忽略。
- `IMediaMtxService.AddOrUpdateAsync(camera)` 登记新路径或更新已有路径的源和凭据，默认实现成功返回播放 URL、失败抛出异常；自定义实现可返回 `null`，调用方应检查结果。HikVision 通过 `Options` 传入摄像头配置并在内部调用服务。成功只表示网关接受配置，不代表摄像头已连通；更新可能中断现有播放。
- 默认服务在登记成功后记录 RTSP 源地址和 WebRTC 播放地址，省略用户名、密码、查询字符串和片段；不要将凭据放在 URL 路径中。
- 默认服务记住当前网关中已成功登记或更新的路径，后续优先更新；路径状态不一致时以网关为准。
- `RemoveAsync(path)` 显式删除路径并影响所有观看者。默认实现成功返回 `true`、失败抛出异常；自定义实现可返回 `false`。关闭页面不会删除路径。
- 多路摄像头使用不同路径，共用一个网关；首次观看时通过 RTSP/TCP 按需拉流。动态配置只保存在 MediaMTX 内存中，重启后需由宿主恢复；自管网关启动时重新加载 `Cameras` 中的静态配置。
- 启动、登记和删除操作支持 `CancellationToken`；登记或删除取消、超时后网关可能已经完成变更，应核实状态后再重试。
- `SetGatewayStateAsync` 仅供宿主同步网关状态，业务代码不要调用。

## 播放与声音

- 摄像头 `PlayUrl` 不为 `null` 时使用该完整 HTTP/HTTPS 地址（不允许凭据，空字符串无效）；为 `null` 时默认返回 `http://127.0.0.1:<WebRtcPort>/<Path>/`。可设置 `WebRtcPublicUrl` 为反向代理基址，自管网关的默认播放地址和允许的信令来源随之调整；外部网关的信令来源需自行配置。单路 `PlayUrl` 不改变允许的来源，应与公开基址的代理配置对应。自管网关的 HTTP、Control API 和 ICE 仅监听回环地址；远程播放需另行配置可达的媒体路径、HTTPS 与鉴权。
- MediaMTX 在此方案中转发协议，不自动转码。摄像头需启用音频并选择浏览器支持的 WebRTC 编码，例如 G.711 μ-law（PCMU）或 A-law（PCMA）；AAC 等不兼容编码需另行转码。
- MediaMTX 播放页默认静音，用户需在播放器中取消静音。无声音时还应检查摄像头的音频配置及源流。

## 安全约束

- UI 应通过 HTTPS 访问；调用方负责身份认证、摄像头级权限和 RTSP 目标地址白名单，不要把服务暴露为匿名内网代理。
- 凭据通过 `UserName`、`Password` 传原始值，不要写入 URL、日志或浏览器存储。
- 自管网关的 Control API 使用内部随机密码；外部网关需由部署方保护 API 凭据并限制访问。不要将 Control API 反向代理给浏览器；播放路径不是访问令牌，自管网关的本机读取不提供多租户播放鉴权。

以文档中的公开签名为准，优先读取当前项目实际还原版本的文档，不要凭记忆编造 API。资料缺失时说明缺口，不要猜测。

此 skill 为只读参考资料，不包含脚本。
