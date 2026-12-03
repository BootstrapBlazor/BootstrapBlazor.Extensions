// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">找不到 MediaMTX 可执行文件时抛出的异常。默认服务将解析后的绝对路径放在 FileName 中；需部署工具后重试。</para>
/// <para lang="en">The exception thrown when the MediaMTX executable is missing. The default service puts the resolved absolute path in FileName; deploy the tool before retrying.</para>
/// <para><version>11.0.1</version></para>
/// </summary>
public sealed class MediaMtxToolNotFoundException : FileNotFoundException
{
    /// <summary>
    /// <para lang="zh">使用缺失工具的路径创建异常。</para>
    /// <para lang="en">Creates an exception with the path to the missing tool.</para>
    /// <para><version>11.0.1</version></para>
    /// </summary>
    /// <param name="fileName"><para lang="zh">工具路径。</para><para lang="en">The tool path.</para></param>
    public MediaMtxToolNotFoundException(string fileName)
        : base("MediaMTX was not found. Deploy it manually before starting the gateway; for the default path, run bb-mediamtx --download and then bb-mediamtx --copy in the application directory.", fileName)
    {
    }
}
