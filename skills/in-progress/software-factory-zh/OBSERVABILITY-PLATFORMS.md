# 可观测性平台

> 调研于 2026-10，不保证仍然最新。用它摸清方向，然后自己调研当前的选项：产品、价格、限制和 beta 变化很快。

为了填充可观测性平台槽位、或决定刻意选「无」而作的方向性介绍。各类按**人需要在一次运行内部看到什么**来划分：它的日志、它的 agent trace（每次模型调用和工具调用是一个 span），或那条 trace 与用户系统其余部分连起来的样子。自托管与 SaaS 之别横切后三种类型。当一次运行应当对平台看到的东西采取行动时，把平台变成工单来源：监控器提交工单，运行来读它。

## 运行机如何接入

每一类都通过五种接入点之一接收数据。填充槽位时，把接入点和产品一起写明。

- **Harness OTel**：agent harness 自己导出 OpenTelemetry。Claude Code 和 Claude Agent SDK 接受 `CLAUDE_CODE_ENABLE_TELEMETRY=1` 加 `OTEL_*` 变量，prompt 和工具输出需另行开启；Codex CLI 使用 `config.toml` 中的 `[otel]` 块。（[Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/observability)、[Claude Code](https://code.claude.com/docs/en/monitoring-usage)、[Codex config](https://developers.openai.com/codex/config-advanced)）
- **平台推送**：模型平台替你发送 trace，例如 Claude Managed Agents 会发往在 Claude Console 里设置的 OTLP 目的地。（[Claude docs](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api)）
- **SDK 包装**：运行机代码里的一次调用，比如 LangSmith 的 `configure_claude_agent_sdk()`。
- **Hook 插件**：Claude Code hook 在每次 Stop 时读取会话 transcript 并把它送出，比如 Langfuse 的 Claude Code 插件。
- **网关**：运行机的模型 base URL 指向一个记录日志的代理。不用写运行机代码，而且它只看得到模型调用：harness 内部的工具调用仍然看不见。

OpenTelemetry 是共同的线：harness OTel 和平台推送都能落到任何 OTLP 后端。GenAI 语义约定（`invoke_agent`、`chat`、`execute_tool` span）还在成型，所以预期 span 名称会漂移。（[OTel GenAI agent spans](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans)）

## 类型 1：无（运行机或编排器产品已经展示得够用）

**是什么**：人就在运行机或编排器已经展示的地方读每次运行：CI 运行页面、沙箱仪表盘、保存为运行产物的 agent transcript。没有要构建的接入点，和运行机一样自托管，成本也包含在它的价格里。

**工厂什么时候选它**：每天只有少数运行、一个人盯着，问题只是“失败了吗，它打印了什么？”。大多数工厂从这里开始；当需要跨运行搜索、每次运行的 token 或成本汇总、或比运行机保留得更久的留存时，就会走出这一型。

**起点**：[GitHub Actions run logs](https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization)、[E2B sandbox logs and metrics](https://e2b.dev/docs)、[Daytona sandbox telemetry](https://www.daytona.io/docs/en/observability/otel-collection/)、[OpenAI Agents SDK traces](https://openai.github.io/openai-agents-python/tracing/)。沙箱产品常常也通过 OTLP 转发同一份数据，那就是通往类型 2 的出口。

**核实**：每个运行机产品的留存天数；有些沙箱保留得很少（Daytona：3 天，截至 2026-10）。

## 类型 2：LLM 与 agent 追踪平台

**是什么**：围绕 agent trace 构建的后端：每次运行是一棵模型调用和工具调用的树，带 token 成本、prompt 和会话，通常还叠加了 eval 和数据集。

**工厂什么时候选它**：人要在许多运行之上问“agent 为什么那样做？”；复盘运行或人在比较不同运行；token 开销需要按运行汇总。自托管一个开源产品能把 transcript 留在内部。

**这一类型的特征**：接受 harness OTel、SDK 包装或 hook 插件，通常也接受平台推送。按量计费，而 agent 运行 span 很密集（每次工具调用一个 span），所以要按运行而不是按请求来做预算。

**起点**：[Langfuse](https://langfuse.com/pricing) 和 [Arize Phoenix](https://phoenix.arize.com)（开源、可自托管）、[LangSmith](https://www.langchain.com/pricing-langsmith)、[Braintrust](https://www.braintrust.dev/pricing)。

**核实**：免费层限制、计费单位（trace、span、unit 或 GB；Braintrust 在 2026-03 改用 GB）、哪一档解锁自托管，以及当前的所有权归属。

## 类型 3：通用 APM 与日志后端

**是什么**：用户现有的可观测性栈（每个服务的日志、指标、分布式 trace），外加一个 agent 或 LLM 视图。

**工厂什么时候选它**：团队已经在为此付费；运行需要接入 app 自己的 trace（Agent SDK 会传播 `TRACEPARENT`，于是一次运行嵌套在它调用者的 trace 里）；或者一个监控型工单来源已经在从它读数据。

**这一类型的特征**：harness OTel 直达厂商的 OTLP 端点。按 GB、事件或主机定价，所以工厂的用量在现有账单上只是个零头，放到新账单上却会让人意外。

**起点**：[Datadog Agent Observability](https://www.datadoghq.com/product/llm-observability/)、[Grafana Cloud](https://grafana.com/pricing/)、[Honeycomb](https://www.honeycomb.io/pricing)、[SigNoz](https://signoz.io/pricing/)（开源）。

**核实**：agent 视图是 GA 还是 preview、哪些 harness 有接入指南，以及免费层额度。

## 类型 4：带请求日志的 LLM 网关

**是什么**：运行机与模型提供方之间的代理，记录每个请求和响应，旁边还有路由、密钥、预算和缓存。

**工厂什么时候选它**：用户想要每次运行的花费上限，或为许多运行机共用一个密钥库，而日志顺带就有；或者 harness 自己无法导出。它只看得到模型调用，所以要搭配类型 2 或 3 来看工具调用。

**起点**：[LiteLLM Proxy](https://docs.litellm.ai/docs/proxy/logging)（开源，把日志转发到 Langfuse 或 OTel）、[Portkey](https://portkey.ai/pricing)。

**核实**：SaaS 的按请求定价，以及该产品是否仍在积极开发（截至 2026-10，Helicone 被收购后进入了维护模式）。

## 进一步调研

对照这些决定该槽位的问题，逐一检查每个候选：

1. **运行机或编排器已经展示得够用吗？** 把人的需求（跨运行搜索、每次运行成本、留存）和运行页面或沙箱仪表盘给的东西作比较。这里答“是”，就意味着刻意选择“无”。
2. **agent harness 如何导出 trace？** 查明该 harness 支持五种接入点中的哪些，以及产品接受哪些。确认工具调用会以 span 到达，并确认 prompt 和工具输出是否需要额外开启。
3. **可以自托管吗？** 许可证、哪一档允许，以及它跑在什么之上。当 transcript 必须留在内部时，这是决定性的。
4. **成本是什么形状？** 计费单位、免费层，以及假设每次工具调用一个 span 的每次运行估算，再乘以每天的运行次数。
5. **留存期多长？** 各档保留的天数，对照运行出错时人会回看多远。

**答案在哪里**：厂商的定价页面（单位、档位、留存）；厂商针对具体 harness 的集成文档；harness 自己的监控文档（导出什么、哪些 flag 是 beta）；OpenTelemetry GenAI 语义约定；产品仓库（看许可证和发布活跃度）；厂商的 changelog 或博客（看所有权变更）。

**什么最快过时**：免费层限制和价格；beta 和 preview 标志（Claude Code 的 trace 导出、Console 平台推送、厂商的 agent 视图）；所有权和维护状态；计费单位；留存天数；GenAI span 名称。
