namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 聊天服务接口。</para>
/// <para lang="en">The interface for the Azure OpenAI chat service.</para>
/// <para><version>11.0.2</version></para>
/// </summary>
public interface IAzureOpenAIChatService
{
    /// <summary>
    /// <para lang="zh">设置此服务实例使用的 Azure OpenAI 配置。</para>
    /// <para lang="en">Sets the Azure OpenAI configuration used by this service instance.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="option">
    /// <para lang="zh">Azure OpenAI 配置。</para>
    /// <para lang="en">The Azure OpenAI configuration.</para>
    /// </param>
    void SetOption(AzureOpenAIOption option);

    /// <summary>
    /// <para lang="zh">获取聊天响应消息集合。</para>
    /// <para lang="en">Gets the collection of chat completion messages.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息集合。</para>
    /// <para lang="en">The collection of chat completion messages.</para>
    /// </returns>
    Task<IEnumerable<AzureOpenAIChatMessage>> GetChatCompletionsAsync(string context, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">以流的形式获取聊天响应消息。</para>
    /// <para lang="en">Gets chat completion messages as a stream.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="context">
    /// <para lang="zh">用户输入。</para>
    /// <para lang="en">The user input.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">聊天响应消息流。</para>
    /// <para lang="en">A stream of chat completion messages.</para>
    /// </returns>
    IAsyncEnumerable<AzureOpenAIChatMessage> GetChatCompletionsStreamingAsync(string context, CancellationToken cancellationToken = default);

    /// <summary>
    /// <para lang="zh">创建新话题。</para>
    /// <para lang="en">Creates a new chat topic.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <returns>
    /// <para lang="zh">表示异步操作的任务。</para>
    /// <para lang="en">A task representing the asynchronous operation.</para>
    /// </returns>
    Task CreateNewTopic();
}
