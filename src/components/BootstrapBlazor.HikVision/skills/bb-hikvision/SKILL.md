---
name: bb-hikvision
description: 随 BootstrapBlazor.HikVision NuGet 包提供的 API 参考。需要集成海康威视 Web 插件或 WebRTC 预览、查询相关组件的公开 API，或修复相关调用错误时使用。
---

# HikVision 使用参考

先读 [references/llms.txt](references/llms.txt)，再查 [HikVisionWebPlugin](references/components/HikVisionWebPlugin.txt)。以实际引用版本和源码为准，不编造参数。

## WebSDK 插件

`HikVisionWebPlugin` 在浏览器加载海康 WebSDK，使用摄像机账号登录，可预览、抓图、查询通道和控制声音，与 MediaMTX WebRTC 路径不同。

- 等待 `OnInitedAsync` 成功后调用 `Login`；默认协议 `HikVisionLoginType.Http`，成功返回 `true`，失败查看 `LoginErrorCode`、`LoginErrorMessage`。
- 登录后通过 `OnGetChannelsAsync` 接收通道。当前 JS 模块未导出 `getChannelList`，不要依赖 `GetChannelList()` 手动刷新。
- `CapturePicture` 返回发起抓图的布尔结果，不返回图片流；`CapturePictureAndDownload` 通过浏览器下载画面。

## 安全

调用方负责身份认证、摄像头级权限及 RTSP 目标白名单；不要把凭据写入浏览器存储、播放 URL 或日志。API 密码不提供播放鉴权，仅保护 BB 页面也不等于保护独立播放地址；不要将 Control API 反向代理到公网。
