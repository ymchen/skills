# Engineering

我每天用于代码工作的 skills。这是 [mattpocock/skills](https://github.com/mattpocock/skills) 的简体中文译本，每个 skill 都有对应的 `-zh` 版本，安装后命令名同样带 `-zh` 后缀。

英文原文保留在每个 `-zh` 目录的同级目录中（例如 `./tdd/SKILL.md`），需要对照时可以直接打开。

## User-invoked

只有你输入名称时才能触达（Claude Code：`disable-model-invocation: true`；Codex：`agents/openai.yaml` 中的 `policy.allow_implicit_invocation: false`）。

- **[ask-matt-zh](./ask-matt-zh/SKILL.md)** - 询问当前情境适合哪个 skill 或 flow；它是本仓库 user-invoked skills 的 router。（英文原文：[ask-matt](./ask-matt/SKILL.md)）
- **[grill-with-docs-zh](./grill-with-docs-zh/SKILL.md)** - 追问式访谈，同时构建项目的 domain model、打磨术语，并内联更新 `GLOSSARY.md` 与 ADRs。（英文原文：[grill-with-docs](./grill-with-docs/SKILL.md)）
- **[triage-zh](./triage-zh/SKILL.md)** - 通过 triage roles state machine 推进 issues。（英文原文：[triage](./triage/SKILL.md)）
- **[improve-codebase-architecture-zh](./improve-codebase-architecture-zh/SKILL.md)** - 扫描 codebase 中的 deepening opportunities，生成可视化 HTML report，然后围绕你选中的候选项继续 grilling。（英文原文：[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)）
- **[setup-matt-pocock-skills-zh](./setup-matt-pocock-skills-zh/SKILL.md)** - 配置 issue tracker、triage labels 和 domain docs 布局。每个 repo 运行一次。（英文原文：[setup-matt-pocock-skills](./setup-matt-pocock-skills/SKILL.md)）
- **[to-spec-zh](./to-spec-zh/SKILL.md)** - 把当前对话整理成 spec 并发布到 issue tracker。不做访谈，只综合已经讨论过的内容。（英文原文：[to-spec](./to-spec/SKILL.md)）
- **[to-tickets-zh](./to-tickets-zh/SKILL.md)** - 把计划、规格说明或当前对话拆成可独立交付和验证的实现任务，标明前置依赖，在本地文件或真实 tracker 上发布。（英文原文：[to-tickets](./to-tickets/SKILL.md)）
- **[implement-zh](./implement-zh/SKILL.md)** - 基于 spec 或 ticket 集合实现一段工作，在预先约定的 seams 处驱动 `/tdd`，并在提交前以 `/code-review` 收尾。（英文原文：[implement](./implement/SKILL.md)）
- **[implement-spec-zh](./implement-spec-zh/SKILL.md)** - 在单一 integration branch 上实现整份 spec。把 tickets 当作 task graph 来推进，在 ready frontier 上并行运行 implementer subagents 以最大化并发，最后以 `/code-review` 收尾。（英文原文：[implement-spec](./implement-spec/SKILL.md)）
- **[wayfinder-zh](./wayfinder-zh/SKILL.md)** - 把超出单个 agent session 的大块工作规划成 issue tracker 上的 decision tickets 共享 map，逐一解决直到通往 destination 的路清晰。（英文原文：[wayfinder](./wayfinder/SKILL.md)）
- **[retro-zh](./retro-zh/SKILL.md)** - 一次 session 结束后，针对 coding agent 的环境（navigation、automated checks、coding standards、steering files、tooling）提出改进建议，最严重的排最前。（英文原文：[retro](./retro/SKILL.md)）

## Model-invoked

模型或用户都可以触达（触发语写得比较丰富，方便模型主动伸手）。

- **[prototype-zh](./prototype-zh/SKILL.md)** - 构建 throwaway prototype 来回答一个设计问题：state/logic 问题产出一个可分享的单一 HTML 文件，或产出几个可从同一路由切换的 radically different UI 变体。（英文原文：[prototype](./prototype/SKILL.md)）
- **[diagnosing-bugs-zh](./diagnosing-bugs-zh/SKILL.md)** - 面向棘手 bug 和性能回退的纪律化诊断循环：构建一个会对这个 bug 变红的 feedback loop → minimise → hypothesise → instrument → fix → regression-test。（英文原文：[diagnosing-bugs](./diagnosing-bugs/SKILL.md)）
- **[research-zh](./research-zh/SKILL.md)** - 对照 high-trust primary sources 调研问题，并把带引用的 findings 保存为 Markdown 文件。（英文原文：[research](./research/SKILL.md)）
- **[tdd-zh](./tdd-zh/SKILL.md)** - 使用 red-green-refactor 循环做 test-driven development；一次一个 vertical slice 地构建功能或修复 bug。（英文原文：[tdd](./tdd/SKILL.md)）
- **[domain-modeling-zh](./domain-modeling-zh/SKILL.md)** - 主动构建和打磨项目 domain model：挑战术语、用 edge-case scenarios 做压力测试，并内联更新 `GLOSSARY.md` 与 ADRs。（英文原文：[domain-modeling](./domain-modeling/SKILL.md)）
- **[codebase-design-zh](./codebase-design-zh/SKILL.md)** - 设计 deep modules 的共享纪律和词汇：小 interface、clean seam、通过 interface 测试。（英文原文：[codebase-design](./codebase-design/SKILL.md)）
- **[code-review-zh](./code-review-zh/SKILL.md)** - 对 fixed point 以来的 diff 做双轴 review：Standards 与 Spec 分开检查，并用并行 sub-agents 运行。（英文原文：[code-review](./code-review/SKILL.md)）
- **[pr-zh](./pr-zh/SKILL.md)** - PR 正文应有的形态：用最小的可视化 summary 讲清变更，附上证明它有效的 before/after 证据，再做一次合并风险判断（单向门还是双向门，外加 blast radius）。（英文原文：[pr](./pr/SKILL.md)）
- **[wizard-zh](./wizard-zh/SKILL.md)** - 生成一个交互式 bash wizard，带人走过只有人才能完成的步骤：provisioning infrastructure、设置 credentials 或 CI secrets、操作陌生的第三方 dashboard，或执行一次性 migration/cutover。（英文原文：[wizard](./wizard/SKILL.md)）
