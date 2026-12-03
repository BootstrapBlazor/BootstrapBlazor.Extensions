# BootstrapBlazor.MediaMtx

ASP.NET Core 服务端摄像头管理服务，通过 MediaMTX 将 RTSP/RTSPS 转为 WebRTC。支持自管进程或连接外部本机网关，不支持独立 WebAssembly 宿主。

服务按需启动网关，首次观看时通过 RTSP/TCP 拉流；登记成功不代表摄像头在线。MediaMTX 不自动转码，摄像头应使用浏览器支持的视频、音频编码。

## 安装与工具部署

```powershell
dotnet add package BootstrapBlazor.MediaMtx
dotnet tool install -g BootstrapBlazor.MediaMtx.Cli
bb-mediamtx --download --copy --output .\publish
```

主包不附带原生工具，也不会在还原或运行时下载。CLI 需要 .NET 11，默认复制本机平台的工具和许可证到 `<输出目录>\mediamtx-tools\<RID>`；构建输出目录也需通过 `--output` 显式指定。

跨平台部署时指定目标 RID：

```powershell
bb-mediamtx --download --copy --rid linux-x64 --output .\publish
```

支持 `win-x64`、`linux-x64`、`linux-arm64`、`linux-arm`（ARMv7）、`osx-x64`、`osx-arm64`。从 Windows 跨平台部署后，需在目标机器设置工具执行权限。

`--download` 准备并校验缓存；`--copy` 只从缓存复制，不联网；`--force` 覆盖输出工具和许可证，不强制下载。CLI 失败时输出警告但不返回非零退出码，应检查警告和目标文件。

## 注册与配置

```csharp
builder.Services.AddMediaMtxService();
```

服务从 `MediaMtxOptions` 配置节绑定选项，也支持 `AddMediaMtxService(configureOptions)` 回调。默认实现为单例，使用 `IOptions<MediaMtxOptions>`，配置变更需重启应用。注册本身不启动网关。

```json
{
  "MediaMtxOptions": {
    "Gateway": {
      "Port": 9997,
      "Password": ""
    },
    "WebRtc": {
      "Port": 8889,
      "Ice": {
        "Port": 8189
      }
    },
    "Cameras": {
      "hikvision": {
        "RtspUrl": "rtsp://192.0.2.1:554/Streaming/Channels/101",
        "UserName": "camera",
        "Password": ""
      }
    }
  }
}
```

上面的空密码是占位。自管模式必须提供非空白 `Gateway:Password`，API 用户名固定为 `gateway`。它与摄像头密码用途不同，强度、存储和轮换由部署方维护；共享网关的宿主应使用相同 API 密码。

开发环境可使用 User Secrets：

```powershell
dotnet user-secrets set "MediaMtxOptions:Gateway:Password" "<api-password>"
dotnet user-secrets set "MediaMtxOptions:Cameras:hikvision:Password" "<camera-password>"
```

生产环境通过部署 Secret 或环境变量提供，例如 `MediaMtxOptions__Gateway__Password`、`MediaMtxOptions__Cameras__hikvision__Password`。不要提交实际密码；生产环境默认不加载 `appsettings.Development.json` 或 User Secrets。子进程会接收 API 密码和摄像头源凭据，需限制宿主和子进程的访问权限。

| 选项 | 默认值与用途 |
| --- | --- |
| `Gateway:Port` | `9997`，回环 Control API 的 TCP 端口。 |
| `Gateway:Password` | 自管网关必填；用于 API 认证，不是播放密码。 |
| `Gateway:UseExternalGateway` | 是否使用外部本机网关，默认为 `false`。 |
| `Gateway:ExternalUserName` / `Gateway:ExternalPassword` | 外部网关控制 API 凭据；用户名默认为 `gateway`。 |
| `WebRtc:Port` | `8889`，回环播放页面及信令的 TCP 端口，须与 `Gateway:Port` 不同。 |
| `WebRtc:Ice:Port` | `8189`，媒体 UDP 端口。 |
| `WebRtc:Ice:Address` | `127.0.0.1`，自管网关的媒体 UDP 监听 IP；公网使用可设为 `0.0.0.0`。 |
| `WebRtc:Ice:IpsFromInterfaces` | `false`，是否将网卡地址作为 ICE 候选地址。 |
| `WebRtc:Ice:AdditionalHosts` | 默认为 `["127.0.0.1"]`，额外公布的 ICE IP 或主机名。 |
| `WebRtc:PublicUrl` | 可选的 HTTP/HTTPS 播放基址，可带路径前缀，不允许凭据、查询字符串或片段；不配置 ICE。 |
| `Gateway:MediaMtxPath` | 默认 `mediamtx-tools\<RID>\mediamtx.exe`（Windows）或对应的 `mediamtx`；相对应用目录解析。 |
| `Cameras` | 可选的静态摄像头字典，以键作为播放路径，忽略值中的 `Path`、`PlayUrl`。 |

自管网关的完整 YAML 由服务生成，关闭其他协议监听器和 MediaMTX 日志目的地。API 密码和摄像头源通过子进程环境传递，不写入生成的 YAML。

## 播放与动态登记

使用本包的 `MediaMtxPlayer` 组件时，在已授权的 Interactive Server 页面直接渲染即可。以下示例从服务器配置取得摄像头凭据：

```razor
@using BootstrapBlazor.Components
@inject Microsoft.Extensions.Options.IOptions<MediaMtxOptions> GatewayOptions

<MediaMtxPlayer Options="@camera" />

@code {
    private MediaMtxCameraOptions camera = default!;

    protected override void OnInitialized()
    {
        var source = GatewayOptions.Value.Cameras["hikvision"];
        camera = new()
        {
            Path = "hikvision",
            RtspUrl = source.RtspUrl,
            UserName = source.UserName,
            Password = source.Password
        };
    }
}
```

组件首次交互渲染时依次调用 `EnsureStartedAsync()`、`AddOrUpdateAsync(camera)`，成功后显示 iframe；预渲染不启动网关。组件不自动重试，修改源或重试需重新创建组件实例。登记失败时不显示播放器，即使显式设置 `PlayUrl`。

自行管理时，在服务端注入 `IMediaMtxService`：

```csharp
await mediaMtx.EnsureStartedAsync(cancellationToken);
var playerUrl = await mediaMtx.AddOrUpdateAsync(camera, cancellationToken);
// 显式删除路径时调用，所有观看者都会受影响：
await mediaMtx.RemoveAsync(camera.Path!, cancellationToken);
```

`AddOrUpdateAsync` 新增或更新路径，默认实现成功返回播放 URL、失败抛出异常。`RemoveAsync` 删除不存在的路径也会抛出异常；`SetGatewayStateAsync` 仅供宿主同步状态，业务代码无需调用。

- `Path` 必须非空。建议调用方限制为小写字母开头，仅包含小写字母、数字和连字符，最长 63 个字符，排除 `all`。
- `RtspUrl` 必须是包含主机名且不含用户信息的绝对 RTSP/RTSPS 地址。`UserName`、`Password` 传原始值，由服务编码；没有用户名时忽略密码。
- `PlayUrl` 为 `null` 时生成 `<WebRtc:PublicUrl>/<Path>/`，未配置公开基址则使用 `http://127.0.0.1:<WebRtc:Port>/<Path>/`。非 `null` 时必须是无凭据的绝对 HTTP/HTTPS 地址，空字符串无效；它不改变监听、允许的来源或 ICE。
- 更新、删除同一路径会影响所有观看者。动态配置只保存在网关内存中，网关重启后需重新登记；关闭播放器不删除路径。

播放页默认静音；有声自动播放受浏览器策略限制。音频可使用 G.711 μ-law（PCMU）或 A-law（PCMA）等浏览器支持的编码，不兼容编码需另行转码。

## 公网部署

例如 nginx 已将 `https://live.example.com/` 反向代理到 MediaMTX 所在机器的 `127.0.0.1:8889`，补充配置：

```json
{
  "MediaMtxOptions": {
    "WebRtc": {
      "PublicUrl": "https://live.example.com/",
      "Ice": {
        "Address": "0.0.0.0",
        "Port": 8189,
        "IpsFromInterfaces": false,
        "AdditionalHosts": ["服务器公网IP"]
      }
    }
  }
}
```

`WebRtc:Ice:AdditionalHosts` 应指向 **MediaMTX 服务器可达的公网 IP 或直连域名**，不是摄像头地址；有 CDN 或代理中转时，不能直接使用只代理 HTTP 的地址。`WebRtc:Ice:Address` 只接受数字 IP，不支持 IPv6 任意地址及 scope ID；主机列表不能为空。以上设置仅用于自管网关。

```text
浏览器 → HTTPS nginx → 127.0.0.1:8889：播放页面和 WHEP 信令
浏览器 → MediaMTX 公网地址:8189/UDP：音视频
MediaMTX → 摄像头 RTSP 地址：源流
```

防火墙和云安全组须放行媒体 UDP 端口，有 NAT 时配置对应映射；HTTP 反向代理不会自动转发 UDP。代理需转发完整播放路径、WHEP 请求及会话地址，路径前缀场景还需处理 `Location` 响应头。HTTPS 页面应嵌入 HTTPS 播放地址，代理的嵌入策略须允许 BB 页面。

媒体 UDP 端口须在 1–65535 范围内。需要 TURN 等超出选项范围的配置时，使用外部网关模式。

## 进程复用

同一服务实例的网关仍运行时，`EnsureStartedAsync` 直接返回。其他宿主先检查 `127.0.0.1:<Gateway:Port>/v3/info`；未能复用时再通过当前用户本机应用数据目录 `BootstrapBlazor\mediamtx-gateways` 下的端口锁协调，并在锁内重试检查。

| 情况 | 行为 |
| --- | --- |
| Control API 返回 HTTP 200 | 使用配置的 API 密码复用该网关，不要求服务记录其 PID。 |
| Control API 不可用 | 检查平台、工具及配置后预检端口并启动；端口被其他进程占用则报错，不接管该进程。 |

复用基于 Control API 探测，不保存或核验进程 PID、启动时间或可执行文件路径；只要 API 探测通过，即使本机没有工具文件或启动平台不受支持，也可复用。HTTP 401/403 会立即报错，不会尝试启动替代进程。配置变化不触发自动重启或停止旧进程；复用已有网关时不会应用新的启动 YAML，摄像头路径需通过管理 API 登记。

端口锁文件只用于协调并发启动，不记录 PID 或 API 密码。宿主释放只关闭自身句柄，网关继续运行。服务不后台守护进程，网关退出后再次调用 `EnsureStartedAsync` 才会尝试启动。启动失败会清理本次启动的进程。

## 外部本机网关

由部署方独立启动 MediaMTX，启用 `127.0.0.1:<Gateway:Port>` 的 Control API，设置具有 API 权限的账号，并自行配置 WebRTC、ICE、播放权限和进程守护：

```json
{
  "MediaMtxOptions": {
    "Gateway": {
      "UseExternalGateway": true,
      "Port": 9997,
      "ExternalUserName": "gateway",
      "ExternalPassword": ""
    },
    "WebRtc": {
      "PublicUrl": "https://live.example.com/"
    }
  }
}
```

通过安全配置源提供 `Gateway:ExternalPassword`。此模式不使用 `Gateway:Password`、不启动或停止进程，也不支持远程 Control API。

每次 `EnsureStartedAsync` 检查 `/v3/info`；首次连接、检测到网关重启或失败后重连会重新登记静态 `Cameras`。`WebRtc:PublicUrl` 仅用于生成播放地址，不更改外部网关的来源或 ICE 设置。多个宿主须协调路径，失败或取消不回滚已完成的登记。

## 排查与安全

先看服务端异常，不要仅根据前台“网关启动失败”判断进程崩溃：

| 现象 | 检查 |
| --- | --- |
| 工具缺失 | `Gateway:MediaMtxPath`、目标 RID、执行权限及 CLI 警告。 |
| ICE 配置无效 | 检查 `WebRtc:Ice:Address`、`WebRtc:Ice:Port` 和 `WebRtc:Ice:AdditionalHosts`。 |
| HTTP 401/403 | 配置密码是否与运行中网关一致；自管模式认证被拒立即失败。 |
| 端口占用、进程退出或就绪超时 | 服务端日志中的端口、工具版本；每次 API 探测最多等待 10 秒，跨宿主未复用时可能探测两次。 |
| 播放页可见但无画面 | 服务器到摄像头的 RTSP、凭据、编码，以及浏览器到 ICE 公网地址的 UDP 连通性。 |

部署方负责 UI 身份认证、摄像头级授权、RTSP 目标限制和播放访问控制。API 密码不保护播放路径，内置读取权限不提供摄像头级播放鉴权；仅保护 BB 页面不足以保护独立播放地址。不要将 `9997` Control API 代理到公网，也不要将凭据放入播放 URL、日志或浏览器存储。
