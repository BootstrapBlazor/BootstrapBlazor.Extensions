# BootstrapBlazor.HikVision

海康威视摄像机预览组件，包括通过 MediaMTX 播放页面预览的 `HikVisionWebRtc`，以及依赖海康 WebSDK 的 `HikVisionWebPlugin`。

```powershell
dotnet add package BootstrapBlazor.HikVision
```

## WebRTC 预览

`HikVisionWebRtc` 使用服务端 `BootstrapBlazor.MediaMtx` 管理网关和登记摄像头，再以 iframe 展示播放页面。网关由服务管理，组件不负责下载工具或管理进程；此方案需要支持运行进程的服务端宿主，不适用于独立 WebAssembly 宿主。

在服务端注册：

```csharp
builder.Services.AddBootstrapBlazor();
builder.Services.AddMediaMtxService();
```

在已授权的 Interactive Server 页面使用：

```razor
@using BootstrapBlazor.Components

<HikVisionWebRtc Options="@camera" Title="入口摄像头" />

@code {
    private readonly MediaMtxCameraOptions camera = new()
    {
        Path = "entrance",
        RtspUrl = "rtsp://192.0.2.1:554/Streaming/Channels/101"
    };
}
```

组件仅在首次交互渲染时启动网关并登记摄像头，预渲染不会启动。`Options` 未设置时显示配置缺失提示；异步加载配置时，应等配置就绪后再创建组件。首次渲染后的配置更改不会重新登记，重试或更换摄像头源时需要重新创建组件实例。

默认服务要求 `Path` 非空，`RtspUrl` 为不含用户信息的绝对 RTSP/RTSPS 地址。凭据使用 `UserName`、`Password` 由服务端安全配置提供，不要写入地址、日志或浏览器存储。登记成功只表示网关接受配置，不代表摄像机在线或已有首帧。相同路径的更新或删除会影响所有观看者。

`PlayUrl` 为 `null` 时由服务生成播放地址，空字符串无效；自定义地址必须是不含凭据的绝对 HTTP/HTTPS 地址。`IsMuted` 默认保留原地址及其 `muted` 参数；设为 `false` 时写入 `muted=false`，有声自动播放仍受浏览器策略限制。`Title` 默认为 `WebRTC`，用作 iframe 无障碍标题。

首次使用前需单独部署 MediaMTX 原生工具，例如使用独立的 `BootstrapBlazor.MediaMtx.Cli`：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease
bb-mediamtx --download
bb-mediamtx --copy --output .\publish
```

`--download` 未指定 `--rid` 时准备本机平台的缓存，指定具体 RID 时只准备该平台，指定 `--rid all` 时准备全部支持平台。`--copy` 从缓存复制到指定目录的 `mediamtx-tools\<RID>`，未指定 RID 时复制本机平台；跨平台复制需指定目标 `--rid`。组合 `--download --copy --rid all` 时会准备全部平台缓存，但只复制本机平台；`--copy --rid all` 无效。CLI 失败时输出警告，但仍以成功状态退出，应检查提示和目标文件。服务不会自动下载工具；工具缺失、网关启动失败和摄像头登记失败分别显示对应提示。

默认网关的 HTTP、Control API 和 ICE 仅监听回环地址。远程播放需要可达的信令和媒体路径、HTTPS 与鉴权；仅设置 `WebRtcPublicUrl` 或 `PlayUrl` 不会改变 ICE 地址。工具部署、配置及安全限制详见 `BootstrapBlazor.MediaMtx` 包文档。

## WebSDK 插件

`HikVisionWebPlugin` 使用浏览器端海康 WebSDK，需先等待 `OnInitedAsync` 返回初始化状态，再调用 `Login`。登录成功后通过 `OnGetChannelsAsync` 接收通道信息；登录失败可检查 `LoginErrorCode` 和 `LoginErrorMessage`。

当前组件模块未导出 `getChannelList`，手动调用 `GetChannelList()` 可能触发 JSInterop 异常。`CapturePicture` 返回发起抓图的布尔结果，不返回图片流；`CapturePictureAndDownload` 通过浏览器下载画面。

摄像头管理页面须进行身份认证、摄像头级权限检查和 RTSP 目标地址限制。WebSDK 插件的安装及浏览器兼容性应以设备和供应商文档为准。
