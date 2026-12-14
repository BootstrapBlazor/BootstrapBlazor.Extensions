# BootstrapBlazor.HikVision

海康威视摄像机预览组件，包括依赖海康 WebSDK 的 `HikVisionWebPlugin`。

```powershell
dotnet add package BootstrapBlazor.HikVision
```

## WebSDK 插件

`HikVisionWebPlugin` 使用浏览器端海康 WebSDK，需先等待 `OnInitedAsync` 返回初始化状态，再调用 `Login`。登录成功后通过 `OnGetChannelsAsync` 接收通道信息；登录失败可检查 `LoginErrorCode` 和 `LoginErrorMessage`。

当前组件模块未导出 `getChannelList`，手动调用 `GetChannelList()` 可能触发 JSInterop 异常。`CapturePicture` 返回发起抓图的布尔结果，不返回图片流；`CapturePictureAndDownload` 通过浏览器下载画面。

摄像头管理页面须进行身份认证、摄像头级权限检查和 RTSP 目标地址限制。WebSDK 插件的安装及浏览器兼容性应以设备和供应商文档为准。
