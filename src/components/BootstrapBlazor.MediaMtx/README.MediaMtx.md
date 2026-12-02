# BootstrapBlazor.MediaMtx

ASP.NET Core 动态 RTSP 摄像头服务。调用方通过 `EnsureStartedAsync` 按需启动 MediaMTX 进程，管理多个播放路径，并按需转发 RTSP 到 WebRTC；HikVision 播放组件在首次交互渲染时调用该服务。
启动不连接摄像头；首次观看时通过 RTSP/TCP 按需拉流，转发为 WebRTC。
主包提供默认进程启动器，但不附带 MediaMTX；通过 `bb-mediamtx` CLI 从 GitHub 下载或自行部署工具，详见“工具部署与进程生命周期”。

## 安装

在服务端项目中安装：

```powershell
dotnet add package BootstrapBlazor.MediaMtx
```

## 注册与网关配置

```csharp
// 仅注册服务；调用 EnsureStartedAsync 时启动网关：
builder.Services.AddMediaMtxService();
```

```json
{
  "MediaMtxOptions": {
    "WebRtcPort": 8889,
    "WebRtcIcePort": 8189,
    "ApiPort": 9997,
    "Cameras": {
      "hikvision": {
        "RtspUrl": "rtsp://192.0.2.1:554/stream",
        "UserName": "camera"
      },
      "gate": {
        "RtspUrl": "rtsp://192.0.2.2:554/stream",
        "UserName": "camera"
      }
    }
  }
}
```

`Cameras` 是可选的静态摄像头字典，网关启动时自动登记，无需调用 `AddOrUpdateAsync`。
键即播放路径，值使用不含用户信息的 `RtspUrl` 和可选的 `UserName`、`Password`；值中的 `Path` 和 `PlayUrl` 在生成静态网关配置时被忽略。
密码应通过 User Secrets 等安全配置源提供，不要提交到 `appsettings.json`。
User Secrets 的 `secrets.json` 使用与 `appsettings.json` 相同的层次结构，按路径合并：

```json
{
  "MediaMtxOptions": {
    "Cameras": {
      "hikvision": {
        "Password": "<password>"
      }
    }
  }
}
```

对应的环境变量名为 `MediaMtxOptions__Cameras__hikvision__Password`。ASP.NET Core 默认只在 Development 环境加载 User Secrets。
**注意**：该环境变量可能被 MediaMTX 子进程继承；使用环境变量时需评估子进程及宿主的访问权限。
网关通过子进程环境传递包含凭据的源地址，不会将其写入生成的临时配置文件；不要把凭据放在 URL 查询字符串或日志中。
静态摄像头同样按需使用 RTSP/TCP 拉流；修改摄像头配置后需重启应用。
`AddMediaMtxService` 注册默认进程启动器和主服务，从 `MediaMtxOptions` 配置节绑定选项，也可通过 `configureOptions` 回调覆盖选项。默认服务使用 `IOptions<MediaMtxOptions>`，配置变更后需重启应用。
`BootstrapBlazor.MediaMtx` 核心包负责网关进程生命周期和摄像头管理；原生工具由独立的 `BootstrapBlazor.MediaMtx.Cli` 部署，所有平台统一调用 `AddMediaMtxService`。
默认启动器支持 Windows x64、Linux x64/ARM64/ARMv7 和 macOS x64/ARM64。不支持的操作系统或系统架构会记录警告，并向 `EnsureStartedAsync` 调用方报告启动失败。
自行实现 `IMediaMtxProcessLauncher` 时，在调用 `AddMediaMtxService` 前注册该接口，默认启动器不会覆盖已有注册；启动器使用宿主提供的 `ProcessStartInfo` 启动并返回进程，宿主负责就绪探测和清理。
HTTP 和 Control API 使用不同 TCP 端口，ICE 使用 UDP。
Control API 仅监听回环地址，使用每个宿主实例生成的内部随机密码，不提供浏览器调用入口。
`IMediaMtxService.SetGatewayStateAsync` 仅供宿主同步网关状态；自定义实现应在密码为 `null` 时
停止管理请求，并在网关就绪后使用提供的密码认证 Control API 请求。

### WebRTC 首次加载时启动

在服务端注册服务；应用启动时不运行网关：

```csharp
builder.Services.AddMediaMtxService();
```

在已授权的 Interactive Server 页面使用播放器（引用 `BootstrapBlazor.HikVision`，它会依赖本包）：

```razor
<HikVisionWebRtc Options="@camera" />

@code {
    private readonly MediaMtxCameraOptions camera = new()
    {
        Path = "hikvision",
        RtspUrl = "rtsp://192.0.2.1:554/stream"
    };
}
```

组件只负责展示和调用服务，依次等待 `EnsureStartedAsync()`、`AddOrUpdateAsync(camera)`，
在服务返回播放地址后切换为 iframe。初始化期间显示黑底占位；失败时记录日志并显示错误提示。
只在首次交互渲染时执行，不在预渲染时执行。HikVision 由本服务管理进程并调用 Control API。
两个包使用同一个 `MediaMtxCameraOptions` 类型，不支持独立 WASM 宿主。

`EnsureStartedAsync()` 串行处理启动请求：本宿主的网关仍在运行时直接复用；未运行时尝试启动；
服务只启动已部署的工具，不自动安装 CLI 或下载；可执行文件缺失时抛出 `MediaMtxToolNotFoundException`（继承自 `FileNotFoundException`），需手动部署后重试。HikVision 预览会显示工具缺失提示及相对应用目录的路径。
网关就绪最多等待 10 秒；`EnsureStartedAsync` 就绪时完成，取消或失败时抛出异常，后续调用可重试。自定义实现也应在启动失败时抛出异常。
自定义 `IMediaMtxService` 要支持此接入方式，需实现 `EnsureStartedAsync`。

### MediaMTX 配置

MediaMTX 的配置由服务生成，不支持用户提供的 MediaMTX JSON 配置文件。
服务关闭 RTSP、RTMP、HLS、SRT、MoQ 等监听器，并配置本机 Control API 和 WebRTC。
端口和摄像头通过 `MediaMtxOptions` 选项设置；服务将配置写入临时 YAML 文件供子进程启动，
摄像头源地址和内部 API 密码仅通过子进程环境传递。正常停止时会清理临时文件，
强制终止进程时可能无法清理。
服务将子进程日志限制到标准输出并丢弃，不转发可能含源凭据的输出。

## UI 动态登记

在自己的 **Interactive Server** 页面注入 `IMediaMtxService`。以下代码放在已授权的管理页面中；
使用原生 Blazor 表单，不需要把凭据传给播放组件：

```razor
@using BootstrapBlazor.Components
@inject IMediaMtxService MediaMtx

<EditForm Model="@camera" OnSubmit="ConnectAsync">
    <label>Path <InputText @bind-Value="camera.Path" /></label>
    <label>RTSP URL <InputText @bind-Value="camera.RtspUrl" /></label>
    <label>User name <InputText @bind-Value="camera.UserName" /></label>
    <label>Password <InputText type="password" @bind-Value="camera.Password" /></label>
    <button type="submit" disabled="@busy">登记并播放</button>
</EditForm>
@if (error is not null)
{
    <p role="alert">@error</p>
}
@if (playerUrl is not null)
{
    <iframe src="@playerUrl" title="WebRTC" allow="autoplay; fullscreen" referrerpolicy="no-referrer"></iframe>
}

@code {
    private readonly MediaMtxCameraOptions camera = new() { Path = "entrance" };
    private string? playerUrl;
    private string? error;
    private bool busy;

    private async Task ConnectAsync()
    {
        busy = true;
        error = null;
        playerUrl = null;
        try
        {
            await MediaMtx.EnsureStartedAsync();
            playerUrl = await MediaMtx.AddOrUpdateAsync(camera);
            if (string.IsNullOrEmpty(playerUrl))
            {
                playerUrl = null;
                error = "登记或更新失败，请检查摄像头配置和网关是否可用。";
            }
        }
        catch (MediaMtxToolNotFoundException)
        {
            error = "缺少 MediaMTX 后台工具，请联系管理员部署。";
        }
        catch (ArgumentException)
        {
            error = "请检查摄像头地址和网关播放地址配置。";
        }
        catch (HttpRequestException)
        {
            error = "登记或更新失败，请检查摄像头配置和网关是否可用。";
        }
        catch (InvalidOperationException)
        {
            error = "网关尚未就绪。";
        }
        catch (OperationCanceledException)
        {
            error = "启动或登记操作已取消或超时。";
        }
        catch (Exception)
        {
            error = "启动或登记失败，请检查服务端配置和网关状态。";
        }
        finally
        {
            camera.Password = null;
            busy = false;
        }
    }
}
```

此手动管理示例使用原生 iframe；使用 HikVision 时只需传入 `Options`，不要重复调用登记方法。
`IMediaMtxService.AddOrUpdateAsync(camera)` 按 `Path` 登记新路径或更新已有路径的源和凭据。默认服务对未记录的路径优先新增，对已成功登记或更新的路径优先更新；若网关报告路径已存在或不存在，则改用相应的操作。删除成功或网关状态变更后会清除相应记录。更新已有路径可能中断现有播放。
另一个摄像头使用 `parking` 等不同 Path 即可同时播放。
建议调用方限制 Path 以小写字母开头，仅包含小写字母、数字和连字符，最长 63 个字符，排除名称 `all`。默认服务仅检查动态登记的 Path 非空，不执行这些格式校验。
默认服务要求 RTSP/RTSPS URL 为包含主机名且不含用户信息的绝对地址；建议显式提供端口和流路径，不要在查询字符串中放置凭据。调用方需自行限制 RTSP 目标。
用户名、密码传原始值，服务端负责 URL 编码；未提供用户名时密码会被忽略。
示例在每次登记操作结束后清空密码，再次登记时需要重新输入。

`AddOrUpdateAsync` 优先返回摄像头的 `PlayUrl`；为 `null` 时默认返回 `http://127.0.0.1:<WebRtcPort>/<Path>/`。空字符串不是有效地址，会导致登记失败。
如果 nginx 已将公开地址反向代理到本机 WebRTC HTTP 端口，可在 `MediaMtxOptions` 配置节设置
`"WebRtcPublicUrl": "https://example.com/mediamtx/"`，返回的地址将以该基址开头。
支持带路径前缀的绝对 HTTP/HTTPS 地址，不允许包含凭据、查询字符串或片段；未设置时使用回环地址。
服务同时允许该地址的来源访问 WebRTC 信令。单路 `PlayUrl` 不改变允许的来源或 ICE 配置，应与 `WebRtcPublicUrl` 对应的反向代理配置一致。代理需要正确转发播放页面、WHEP 请求及会话地址；
路径前缀场景还需正确处理上游 `Location` 响应头。
`RemoveAsync(path)` 显式删除路径并影响所有观看者；关闭播放器不会自动删除路径。
默认实现删除成功返回 `true`，失败（包括路径不存在）抛出异常；自定义实现可能返回 `false`。
默认 `AddOrUpdateAsync` 成功返回播放地址，失败抛出异常；自定义实现可能返回 `null`，调用方应检查结果。
多个观看者共享一路源，未观看时按 MediaMTX 的按需设置停止拉流。
登记和删除调用支持 `CancellationToken`；HTTP 错误保留状态码，但不暴露可能含源凭据的响应正文。
请求取消或超时时，网关可能已经完成变更，调用方应核实状态，不要盲目重复登记。

登记成功仅表示配置被网关接受，不代表摄像头在线或凭据正确。
动态配置保存在 MediaMTX 内存中，停止或重启后清空，宿主需要自行安全持久化并在启动后恢复；`Cameras` 中的静态配置会在启动时重新加载。

## 声音

MediaMTX 在此方案中转发协议，不自动转码。摄像头需启用音频并选择浏览器支持的 WebRTC 编码，
例如 G.711 μ-law（PCMU）或 A-law（PCMA）；AAC 等不兼容编码需要另行转码。
MediaMTX 播放页面默认静音，播放后需取消静音；仍无声音时检查摄像头的音频配置及源流。

## 安全与访问范围

UI 必须通过 HTTPS 与服务端通信。调用方负责身份认证、摄像头级权限检查和目标 RTSP 地址白名单，
避免将该服务暴露成可访问任意内网地址的匿名代理。
不要将摄像头密码放进播放 URL、日志、浏览器本地存储，或在列表查询中回传。
流路径不是访问令牌；当前播放端允许本机读取，内置服务不提供多租户播放鉴权。
不要直接将 Control API 反向代理给浏览器。

HTTP、Control API、UDP ICE 只监听 `127.0.0.1`。默认返回 URL 中的回环地址指浏览器所在设备。
`WebRtcPublicUrl` 仅改变返回的播放 URL 和允许的信令来源，不会配置 nginx 或更改 ICE 地址；
普通 HTTP 反向代理不能单独使远程浏览器访问回环 UDP ICE，远程播放还需可达的媒体路径和鉴权。
摄像头管理不属于 iframe 播放组件的职责。

## 工具部署与进程生命周期

MediaMTX 可执行文件和许可证由独立的 `BootstrapBlazor.MediaMtx.Cli` 按目标 RID 准备并复制，核心包不附带原生工具。也可全局安装 CLI，在编译或发布后的应用目录手动执行：

```powershell
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli --prerelease
bb-mediamtx --download
Push-Location .\publish
bb-mediamtx --copy
Pop-Location
```

CLI 不内置 MediaMTX 二进制，不读取或修改工程，也不创建或更新工具清单或构建规则。宿主可维护本地工具清单，在 Build、Publish 完成后使用 `--output` 指定输出目录。未指定时使用当前工作目录，不自动解析工程。例如跨平台发布：

```powershell
dotnet publish .\MyApp.csproj -r linux-arm64 --self-contained false --output .\publish
bb-mediamtx --download --rid linux-arm64
bb-mediamtx --copy --rid linux-arm64 --output .\publish
```

从 MSBuild 调用时，若 `MediaMtxRidArgument` 仅包含 RID 值，使用 `--rid "$(MediaMtxRidArgument)"`；若属性已包含 `--rid` 和 RID，直接传入该属性。Build 或 Publish 输出目录需通过 `--output` 显式指定；Windows 上目录末尾反斜杠可能转义结束引号，可分别使用 `"$([MSBuild]::EnsureTrailingSlash('$(TargetDir)'))."` 或 `"$([MSBuild]::EnsureTrailingSlash('$(PublishDir)'))."`。

CLI 准备固定版本 MediaMTX `1.21.4`，缓存位于本机应用数据目录的 `BootstrapBlazor\mediamtx\v<version>\<RID>`。`--download` 只检查或下载缓存，未传 `--rid` 时准备本机平台，传入具体 RID 时准备指定平台，传入 `--rid all` 时准备全部平台；下载时显示进度，准备全部平台时单个平台失败会提示并继续处理其他平台。`--copy` 只从已校验缓存复制，不联网；未传 `--rid` 时复制本机平台。两者组合且传入 `--rid all` 时准备全部平台，只复制本机平台；`all` 不能单独用于 `--copy`。显式传入空 RID 时按本机系统和架构选择。
`--copy` 将工具及 `LICENSE.MediaMTX` 复制到 `--output` 指定目录（默认当前工作目录）的 `mediamtx-tools\<RID>`，已存在的文件默认不覆盖；两个文件都存在时直接结束，不校验缓存。`--copy --force` 覆盖两个文件，但不强制下载。无参数时同样只从缓存补齐缺失文件。
普通 NuGet restore 不下载 MediaMTX；运行时不安装 CLI 或下载工具。离线环境需提前安装 CLI 并通过 `--download` 准备目标 RID 缓存。`--download` 在缓存无效时下载并验证 SHA-256；CLI 失败或取消时输出警告并以成功状态退出，不阻断构建或发布，需检查警告并确认工具已部署。
例如 Windows x64 工具位于 `mediamtx-tools\win-x64\mediamtx.exe`，许可证位于 `mediamtx-tools\win-x64\LICENSE.MediaMTX`；Linux ARMv7 工具位于 `mediamtx-tools\linux-arm\mediamtx`。默认启动路径按运行时操作系统及系统架构选择。
也可以自行从 [MediaMTX Releases](https://github.com/bluenviron/mediamtx/releases) 下载并配置路径，调用 `AddMediaMtxService` 即可使用默认启动器。压缩包中的 `mediamtx.yml` 不会被使用。

`MediaMtxOptions:MediaMtxPath` 默认为 `mediamtx-tools\<平台-架构>\<可执行文件>`，相对应用目录。
自行部署到其他位置时需配置可执行文件路径，Windows 包含 `.exe` 扩展名，例如 `C:\tools\mediamtx\mediamtx.exe`；
Linux 和 macOS 没有扩展名，例如 `/opt/mediamtx/mediamtx`。相对路径以应用目录为基准。
默认或自定义路径找不到工具时向 `EnsureStartedAsync` 调用方报告异常；服务不会自动部署。
在 Linux/macOS 上执行 CLI 时会自动设置工具执行权限；从 Windows 跨平台发布后，需要在目标机器设置执行权限，例如 Linux x64 使用 `chmod a+x mediamtx-tools/linux-x64/mediamtx`。
启动时在 10 秒内重试已认证的 Control API 请求，不依赖子进程日志。只有子进程仍在运行且 Control API 返回 HTTP 200，网关才标记为就绪。
就绪日志包含 PID、工具路径、WebRTC 基址和 ICE 地址，不包含摄像头源或凭据。
进程启动、就绪探测失败或超时时向 `EnsureStartedAsync` 调用方报告异常，并清理本次启动的进程和临时配置文件；失败后可重新调用。默认服务仅支持异步释放；宿主需异步释放服务容器以回收自有进程和临时配置文件，清理失败记录错误日志。
默认启动器使用 .NET `Process` 启动进程，主包负责管理和停止；宿主被强制终止时不保证自动回收 MediaMTX。
重复调用启动入口会复用本宿主的运行中进程，不会重启。
服务不终止或接管其他宿主及手动启动的实例，因为其 Control API 凭据不属于当前宿主；若占用配置端口会报告错误，不中断已有播放。
启动前检查 WebRTC HTTP、Control API 的 TCP 端口和 ICE 的 UDP 端口是否可绑定。
地址仍不可用或被其他进程占用时记录错误日志，并向 `EnsureStartedAsync` 调用方报告失败；应检查端口配置及占用情况，处理后重试。
端口检查与进程启动之间仍可能发生竞争，此时同样记录错误日志并给出处理提示。
网关配置修改后需要重启应用。程序不在后台持续重启崩溃的 MediaMTX；再次调用 `EnsureStartedAsync` 会尝试重新启动，动态摄像头需重新登记。
