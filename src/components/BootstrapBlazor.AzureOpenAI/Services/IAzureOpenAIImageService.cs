namespace BootstrapBlazor.Components;

/// <summary>
/// <para lang="zh">Azure OpenAI 图像服务接口。</para>
/// <para lang="en">The interface for the Azure OpenAI image service.</para>
/// <para><version>11.0.2</version></para>
/// </summary>
public interface IAzureOpenAIImageService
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
    /// <para lang="zh">根据提示词生成图片。</para>
    /// <para lang="en">Generates an image from a prompt.</para>
    /// <para><version>11.0.2</version></para>
    /// </summary>
    /// <param name="prompt">
    /// <para lang="zh">图片生成提示词。</para>
    /// <para lang="en">The image generation prompt.</para>
    /// </param>
    /// <param name="cancellationToken">
    /// <para lang="zh">取消操作的令牌。</para>
    /// <para lang="en">The token to cancel the operation.</para>
    /// </param>
    /// <returns>
    /// <para lang="zh">生成的图片。</para>
    /// <para lang="en">The generated image.</para>
    /// </returns>
    Task<AzureOpenAIImage> GenerateImageAsync(string prompt, CancellationToken cancellationToken = default);
}
