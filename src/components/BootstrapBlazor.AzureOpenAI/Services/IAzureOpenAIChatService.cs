namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 聊天服务接口。</para>
/// <para lang="en">The interface for the Azure OpenAI chat service.</para>
/// </summary>
public interface IAzureOpenAIChatService
{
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
    /// <param name="option">
    /// <para lang="zh">本次请求使用的 Azure OpenAI 配置；未提供时使用服务注册的配置。</para>
    /// <para lang="en">Azure OpenAI configuration for this request; uses the registered service configuration when omitted.</para>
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
    /// <param name="option">
    /// <para lang="zh">本次请求使用的 Azure OpenAI 配置；未提供时使用服务注册的配置。</para>
    /// <para lang="en">Azure OpenAI configuration for this request; uses the registered service configuration when omitted.</para>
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
    /// </summary>
    /// <returns>
    /// <para lang="zh">表示异步操作的任务。</para>
    /// <para lang="en">A task representing the asynchronous operation.</para>
    /// </returns>
    Task CreateNewTopic();
}
