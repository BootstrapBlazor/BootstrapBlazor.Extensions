---
name: bb-hikvision
description: 随 BootstrapBlazor.HikVision NuGet 包提供的 API 参考。需要集成海康威视 Web 插件或 WebRTC 预览、查询相关组件的公开 API，或修复相关调用错误时使用。
---

# HikVision API 参考

此 skill 随 `BootstrapBlazor.HikVision` NuGet 包分发。先阅读 [references/llms.txt](references/llms.txt) 确认当前包收录的组件，再读取对应的 API 文档：

- [HikVisionWebPlugin](references/components/HikVisionWebPlugin.txt)
- [HikVisionWebRtc](references/components/HikVisionWebRtc.txt)

## 项目依赖与职责

HikVision 引用 `BootstrapBlazor.MediaMtx`，网关需要支持运行进程的服务端宿主，不适用于独立 WebAssembly 宿主。

- `HikVisionWebPlugin` 在浏览器加载海康 WebSDK，通过摄像机账号登录，支持预览、抓图、通道列表和声音开关。
- `HikVisionWebRtc` 负责初始化占位、错误提示和 iframe 展示。首次交互渲染时调用注入的 `IMediaMtxService`，不管理进程、下载工具或直接调用 Control API。
- `BootstrapBlazor.MediaMtx` 负责共享网关的启动、就绪探测、摄像头登记及进程清理；CLI 只负责工具下载和复制。不使用 HostedService。

## WebRTC 预览

在服务端注册：

```csharp
builder.Services.AddBootstrapBlazor();
builder.Services.AddMediaMtxService();
```

在已授权的 Interactive Server 页面使用：

```razor
<HikVisionWebRtc Options="@_camera" Title="入口摄像头" />

@code {
    private readonly MediaMtxCameraOptions _camera = new()
    {
        Path = "entrance",
        RtspUrl = "rtsp://192.168.1.100:554/Streaming/Channels/101"
    };
}
```

- `Options` 类型为 `MediaMtxCameraOptions`；摄像头源地址使用 `RtspUrl`，不支持旧的 `Url` 配置键。`UserName`、`Password` 通过服务端安全配置提供，不要传入浏览器存储或写入日志。
- 组件先渲染黑底 16:9 占位和本地化初始化文字，再依次等待 `EnsureStartedAsync()`、`AddOrUpdateAsync(Options)`，成功后切换为 iframe。预渲染不启动网关。
- 默认 MediaMtx 服务是 DI 单例，分别串行处理启动和登记请求；组件各自维护加载状态。
- `Path` 唯一标识摄像头；不同组件使用同一路径提交不同源或凭据时，后一次登记会更新该路径，影响所有观看者并可能中断播放。显式调用服务的 `RemoveAsync` 删除路径也会影响所有观看者。
- `Options` 未设置时显示配置缺失提示，不启动网关；首次交互渲染后赋值或修改配置不会触发初始化或重新登记。异步加载配置时，应等配置就绪后再用 `@if` 创建组件。
- 服务启动或登记失败时记录服务端日志并显示本地化错误，不渲染 iframe，也不自动重试。重试或修改摄像头源、凭据时，需要重新创建组件实例。
- 缺少后台工具时显示 MediaMTX 工具缺失提示及相对应用目录的路径；无法计算相对路径时不显示服务端绝对路径。网关启动和摄像头登记失败分别显示对应提示。
- 组件实现 `IDisposable`，销毁时通过取消令牌请求取消尚未完成的启动和登记，不再刷新已销毁组件。取消不保证撤销已提交的登记请求；移除组件不会删除已登记路径或停止已就绪的共享网关，默认服务会清理未就绪的启动。
- 不提供 `WebRtcUrl`、`OnInitAsync` 参数。即使设置 `Options.PlayUrl`，组件仍会启动网关并登记摄像头，不能像旧版一样只传入已有播放地址。
- 自定义 `IMediaMtxService` 必须实现接口方法；`EnsureStartedAsync` 启动失败时须抛出异常，启动失败或 `AddOrUpdateAsync` 返回空地址时，组件不会显示播放器。

## 配置与播放地址

`MediaMtxOptions` 包括 `MediaMtxPath`、`ApiPort`、`WebRtcPort`、`WebRtcIcePort`、`WebRtcPublicUrl` 及 `Cameras`。默认注册通过 `AddOptionsMonitor<MediaMtxOptions>()` 读取 `MediaMtxOptions` 配置节，也可通过 `AddMediaMtxService(configureOptions)` 回调显式设置。

工具默认从应用目录的 `mediamtx-tools\<RID>` 查找；缺失时服务抛出异常，不自动安装或下载。需提前运行 CLI 的 `--download` 和 `--copy` 或自行部署；未指定 `--rid` 时使用本机平台，指定具体 RID 时处理对应平台。`--download --rid all` 准备全部支持平台；与 `--copy` 组合时仍只复制本机平台，不能单独对 `--copy` 使用 `--rid all`。工具部署、平台支持和服务 API 详见 MediaMtx 包的 `bb-mediamtx` skill。

- `RtspUrl` 是摄像机源地址；`PlayUrl` 是浏览器访问的完整 HTTP/HTTPS 播放页面地址，不能包含凭据。
- 默认服务在摄像头 `PlayUrl` 为 `null` 时按 `WebRtcPublicUrl` 和 `Path` 生成播放地址；空字符串无效。未设置公开基址时使用 `http://127.0.0.1:<WebRtcPort>/<Path>/`。保留路径结尾的 `/`。
- `PlayUrl` 只是单路播放地址覆盖，不改变监听地址、允许的信令来源或 ICE 配置。反向代理应同时配置对应的 `WebRtcPublicUrl`。
- HTTP、Control API、ICE 默认仅监听回环地址。远程浏览器的 `127.0.0.1` 指向客户端自身，需要可达的信令和媒体路径、HTTPS 与鉴权；仅替换播放 URL 不够。
- 服务仅管理自己启动的网关，不接管或停止其他进程。端口占用会导致初始化失败。宿主正常释放服务容器时清理自有进程和临时配置，强制终止宿主不保证清理。
- 网关和摄像头登记就绪不代表摄像机在线或已有首帧。实际观看时 MediaMTX 按需拉流，不自动转码，编码应与浏览器兼容。

## 展示行为

- `IsMuted` 默认为 `true`，保留原播放地址及其中已有的 `muted` 参数；设为 `false` 时写入 `muted=false` 并保留其他查询参数。有声自动播放仍受浏览器策略限制。
- `Title` 默认为 `WebRTC`，用作 iframe 无障碍标题，不显示可见标题。
- iframe 带 `allow="autoplay; fullscreen"` 和 `referrerpolicy="no-referrer"`。
- 外层使用 Bootstrap `ratio ratio-16x9`，附加的 `class`、`style` 合并到容器。初始化和失败时保持黑底画面。
- 初始化中设置 `aria-busy="true"`；未配置、初始化中、初始化失败和播放地址无效的文字均通过 `IStringLocalizer<HikVisionWebRtc>` 提供。
- 默认服务在登记前校验 `PlayUrl`；地址不合法时显示初始化失败，具体原因记录在服务端日志中。
- 反向代理不应使用阻止嵌入的 `X-Frame-Options` 或 CSP `frame-ancestors`；HTTPS 页面应嵌入 HTTPS 播放地址。

## WebSDK 插件

- `HikVisionWebPlugin` 使用浏览器端 WebSDK，需等待 `OnInitedAsync` 报告初始化成功，再调用 `Login`；`Login` 的默认协议参数为 `HikVisionLoginType.Http`，成功返回 `true`，失败可检查 `LoginErrorCode` 和 `LoginErrorMessage`。
- 登录成功后由 JavaScript 调用 `OnGetChannelsAsync`。当前组件模块未导出 `getChannelList`，手动调用 `GetChannelList()` 可能触发 JSInterop 异常；不要依赖该方法刷新通道。
- `CapturePicture` 返回发起抓图的布尔结果，不返回图片流；`CapturePictureAndDownload` 通过浏览器下载画面。

## 注意事项

优先读取当前项目实际还原版本的文档，不要选择全局缓存中的最高版本，也不要凭记忆编造 API。外部基类或未收录的服务入口应查询实际引用的源码。摄像头管理页面须进行身份认证、摄像头级权限检查和 RTSP 目标地址限制。

此 skill 为只读参考资料，不包含脚本。
