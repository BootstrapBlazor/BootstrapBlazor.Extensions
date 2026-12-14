# BootstrapBlazor.Extensions 协作规则

## 项目与命令

- 解决方案为 `BootstrapBlazor.Extensions.slnx`。组件、扩展和中间件分别位于 `src/components/`、`src/extensions/` 和 `src/middleware/`，测试项目位于 `test/`。
- 按改动运行相关测试项目。CI 命令见[推送工作流](.github/workflows/build.yml)和[PR 工作流](.github/workflows/auto-pull-request-checks.yml)。

## 术语

- BootstrapBlazor 简称 BB
- BootstrapBlazor.Extensions 简称 BB.Extensions

## AI 约束

- 不使用 bootstrapblazor skill
- 改前先读相关源码和相近实现，沿用现有模式，只做任务所需的改动并保持公开 API 兼容。
- 不主动引入 NuGet 包
- 不修改 `Directory.Packages.props`（除非说明理由）

## 编码与测试

- 遵循 `.editorconfig` 和相邻代码风格；C# 保持现有可空、命名空间及异步方法约定。Razor 沿用组件已有的代码分工、参数、回调和生命周期模式。
- 不得为 JavaScript 脚本逻辑新增、修改或运行测试，也不得在 GitHub Actions 增加 JavaScript 测试；涉及 JavaScript 时可按需验证相关 C# 组件逻辑。

## 参考文档（按需读取）

- 依赖来源与版本：[依赖说明](docs/agents/dependencies.md)；更新已登记组件依赖：[bb-update](.agents/skills/bb-update/SKILL.md)。
- 修改组件、服务、静态资源或打包行为：[组件自检](docs/agents/component-checklist.md)。
- 提交与 PR：[提交与 PR 指南](docs/agents/pr-guide.md)、[提交信息模板](docs/agents/commit_msg_template.md)、[bb-pr](.agents/skills/bb-pr/SKILL.md)。
- 提示去除首尾空白后恰为 `review`、`代码审查` 或 `审查代码` 时，按[快捷代码审查流程](.agents/skills/bb-review/SKILL.md)执行。
- 接入仓库技能或查询发布包 API：[仓库技能](docs/agents/skills.md)；AI 协作提示词见[团队提示词](.github/AI-TEAM-PROMPTS.md)。
