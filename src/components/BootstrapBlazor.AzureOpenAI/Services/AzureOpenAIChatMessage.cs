// Copyright (c) Argo Zhang (argo@163.com). All rights reserved.
// Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.
// Website: https://www.blazor.zone or https://argozhang.github.io/

using Azure.AI.OpenAI;

namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 聊天消息。</para>
/// <para lang="en">An Azure OpenAI chat message.</para>
/// </summary>
public class AzureOpenAIChatMessage
{
    /// <summary>
    /// <para lang="zh">获取或设置消息角色。</para>
    /// <para lang="en">Gets or sets the message role.</para>
    /// </summary>
    public ChatRole Role { get; set; }

    /// <summary>
    /// <para lang="zh">获取或设置消息内容。</para>
    /// <para lang="en">Gets or sets the message content.</para>
    /// </summary>
    [NotNull]
    public string? Content { get; set; }

    /// <summary>
    /// <para lang="zh">获取消息的时间戳。</para>
    /// <para lang="en">Gets the message timestamp.</para>
    /// </summary>
    public DateTimeOffset Time { get; } = DateTimeOffset.Now;
}

/// <summary>
/// <para lang="zh">聊天消息角色。</para>
/// <para lang="en">The role of a chat message.</para>
/// </summary>
public enum ChatRole
{
    /// <summary>
    /// <para lang="zh">用户。</para>
    /// <para lang="en">User.</para>
    /// </summary>
    User,

    /// <summary>
    /// <para lang="zh">聊天助手。</para>
    /// <para lang="en">Assistant.</para>
    /// </summary>
    Assistant
}
