---
name: bb-mediamtx
description: 提供 BootstrapBlazor.MediaMtx 的配置与 API 参考。适用于在 ASP.NET Core 中托管 MediaMTX 网关、动态管理 RTSP 摄像头，以及排查 WebRTC 播放问题。
---

# MediaMTX 使用参考

先读 [references/llms.txt](references/llms.txt)，再查对应 API。部署示例与排错见 [包内 README](../../README.MediaMtx.md)。以实际引用版本和源码为准，不编造参数。

## 注册与部署

```csharp
builder.Services.AddMediaMtxService();
```

- 主包提供服务端 `IMediaMtxService`，不支持独立 WebAssembly 宿主。DI 默认单例，从 `MediaMtxOptions` 节绑定；可用注册回调覆盖配置，修改后需重启应用。
- 注册不启动网关。先通过 `bb-mediamtx --download --copy --output .\publish` 部署工具；跨平台加 `--rid`。CLI 不修改工程或创建构建规则，运行时不下载工具。
- `Gateway:MediaMtxPath` 默认指向应用目录的 `mediamtx-tools\<RID>\mediamtx.exe`（Windows）或 `mediamtx`；支持 Windows x64、Linux x64/ARM64/ARMv7、macOS x64/ARM64。CLI 需要 .NET 11。
- CLI 的 `--copy` 只使用缓存；`--force` 覆盖输出工具和许可证，不强制下载。失败以警告报告，不能仅凭退出码判断部署成功。

## 配置与密码

| 选项 | 约定 |
| --- | --- |
| `Gateway:Port` / `Gateway:Password` | 自管 Control API 默认 `127.0.0.1:9997`，用户名 `gateway`；密码必填，由部署方维护。 |
| `WebRtc:Port` / `WebRtc:Ice:Port` | 默认回环 TCP `8889` / UDP `8189`；API 与播放 TCP 端口须不同。 |
| `WebRtc:Ice:Address` / `WebRtc:Ice:IpsFromInterfaces` / `WebRtc:Ice:AdditionalHosts` | 自管网关的 UDP 监听 IP、网卡候选地址开关和额外 ICE 主机；默认分别为 `127.0.0.1`、`false`、`["127.0.0.1"]`。 |
| `WebRtc:PublicUrl` | 浏览器使用的绝对 HTTP/HTTPS 播放基址，无凭据、查询字符串或片段；自管模式同时设置允许的信令来源。 |
| `Cameras` | 静态摄像头字典，键为路径；值提供 `RtspUrl`、`UserName`、`Password`，忽略 `Path`、`PlayUrl`。 |

API 密码与摄像头密码分开配置，通过 Secret 或环境变量提供，不写入文档、日志或浏览器存储。生产环境默认不加载 Development 配置或 User Secrets；子进程会接收凭据，需限制访问权限。

## 启动、复用与管理

```csharp
await mediaMtx.EnsureStartedAsync(cancellationToken);
var playerUrl = await mediaMtx.AddOrUpdateAsync(camera, cancellationToken);
```

- 同一服务已有存活进程时直接返回。其他宿主先探测 `127.0.0.1:<Gateway:Port>/v3/info`；若未复用，则通过当前用户和 `Gateway:Port` 的文件锁协调后再次探测。HTTP 200 且当前 API 密码认证通过即复用，不保存或核验 PID、启动时间及可执行文件路径；复用优先于平台及工具文件检查。
- 配置变化不触发自动重启或停止旧进程。
- API 认证返回 401/403 时立即失败；每次 API 探测最多等待 10 秒，跨宿主未复用时可能探测两次。API 不可用时只有端口预检通过才会启动新进程；不接管未知占用进程。
- `BootstrapBlazor\mediamtx-gateways` 下的端口锁只用于并发协调，不保存进程或密码状态。
- 宿主释放不停止网关、不删除路径。网关崩溃后不后台重启，再次调用 `EnsureStartedAsync` 才尝试启动；启动失败会清理本次启动的进程。
- `AddOrUpdateAsync` 新增或更新路径，默认返回播放 URL、失败抛异常；自定义实现可返回 `null`。同一路径的更新影响所有观看者，成功不代表摄像头连通。
- `RemoveAsync(path)` 显式删除路径，默认成功返回 `true`，不存在或失败抛异常。动态路径只保存在网关内存中，重启后需恢复；静态 `Cameras` 在启动时配置。
- `SetGatewayStateAsync` 仅供宿主同步状态。自定义 `IMediaMtxProcessLauncher` 在注册服务前注入，默认注册不会覆盖它。

## 组件渲染

在已授权的 Interactive Server 页面渲染 `MediaMtxPlayer`，`Options` 传 `MediaMtxCameraOptions`。组件首次交互渲染时依次调用 `EnsureStartedAsync()`、`AddOrUpdateAsync(camera)`，成功后以 iframe 显示播放页。

- `IsMuted` 默认 `true`，保留播放页默认静音；设为 `false` 写入 `muted=false`，有声自动播放仍受浏览器策略限制。
- 预渲染不启动网关，登记失败时不显示播放器（即使显式设置 `PlayUrl`）；组件不下载工具、不自动重试，修改源或重试需重新创建组件实例。

## 摄像头与公网播放

- `Path` 非空；建议调用方限制为小写字母开头，仅含小写字母、数字、连字符，最长 63 个字符，排除 `all`。
- `RtspUrl` 是无用户信息的绝对 RTSP/RTSPS 地址，必须包含主机名；用户名、密码传原始值，由服务编码，无用户名时忽略密码。
- `PlayUrl` 为 `null` 时使用 `WebRtc:PublicUrl` 或 `http://127.0.0.1:<WebRtc:Port>/` 加 `Path/`；非 `null` 时必须是无凭据的绝对 HTTP/HTTPS 地址，空字符串无效。它不改变来源或 ICE。
- 公网需同时配置 HTTPS 反向代理和可达的 UDP ICE；使用 `WebRtc:Ice:Address`、`WebRtc:Ice:Port` 和 `WebRtc:Ice:AdditionalHosts`，不必维护 YAML。
- 公布的 ICE 地址必须指向 MediaMTX 服务器而非摄像头或仅代理 HTTP 的 CDN；放行 UDP、防火墙及 NAT 映射。普通 nginx HTTP 代理不转发媒体 UDP，`WebRtc:PublicUrl` 也不改变 ICE。
- MediaMTX 按需 RTSP/TCP 拉流，不转码；编码须与浏览器兼容。播放默认静音，有声自动播放受浏览器限制。

## 外部网关与安全

`Gateway:UseExternalGateway=true` 时只连接 `127.0.0.1:<Gateway:Port>/v3/`，使用 `Gateway:ExternalUserName`（默认 `gateway`）和 `Gateway:ExternalPassword`。不使用 `Gateway:Password`；工具、监听、来源、ICE、鉴权与进程守护由部署方负责。

每次 `EnsureStartedAsync` 检查外部 API，首次连接、检测到重启或失败后重连会登记静态摄像头。服务不停止外部进程，登记失败或取消不回滚已完成操作。

UI 认证、摄像头级授权、RTSP 目标限制及播放鉴权由调用方实现。API 密码不是播放密码，路径不是访问令牌；不要将 Control API 代理到公网。排错先看服务端异常，区分工具缺失、认证失败、端口冲突与媒体不通。
