# 给真正工程师用的 Skills（简体中文版）

[Matt Pocock](https://github.com/mattpocock) 的 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的第三方简体中文译本，非官方仓库。这些 agent skills 是他每天用于真实工程工作的，不是 vibe coding：小、易改、可组合，适用于任何模型。

本仓库为每个 skill 维护一份并行的 `-zh` 简体中文译文（共 39 个）：`skills/<bucket>/<name>/` 是上游英文原文，`skills/<bucket>/<name>-zh/` 是对应的中文译文。中文 skill 的目录名和 frontmatter `name` 都以 `-zh` 结尾，调用时也要带后缀，例如 `/grill-with-docs-zh`。

## 30 秒安装

```bash
npx skills@latest add ymchen/skills
```

选择你想安装的 skills，以及要安装到哪些 coding agents。首次安装时请确保选择 [`setup-matt-pocock-skills-zh`](./skills/engineering/setup-matt-pocock-skills-zh/SKILL.md)，然后在 agent 中运行它，完成 issue tracker、triage labels、docs 目录和中文输出约定的配置。

skills.sh 与 plugin 方式每个 agent 只选其一：两种都装会让每个 skill 被安装两次。

也可以在 Claude Code 中运行：

```
/plugin marketplace add ymchen/skills
/plugin install mattpocock-skills@mattpocock
```

其他 agent 的安装方式见下方「原版 README 翻译」的「安装（30 秒 setup）」。

## 关于这个中文版

中文译文与上游英文原文并存，不改动上游文件。共 39 个 skill 有 `-zh` 译文：engineering 20 个、productivity 7 个、in-progress 9 个、misc 3 个。`skills/deprecated/` 没有译文。

翻译策略是 **skill-guided content localization**：只翻译自然语言说明，保留目录名、skill name、frontmatter key、命令、代码块、路径、URL、package/tool/API 标识符和行为关键 labels。中文以自然、准确、一致、可执行为标准，不逐字直译，也不为了口语化而省略工作流约束。

术语约定见 [TRANSLATION-GLOSSARY.md](./TRANSLATION-GLOSSARY.md)，上游同步记录见 [SYNC.md](./SYNC.md)，逐文件译文清单见 [zh-manifest.json](./zh-manifest.json)。改完译文后运行 `node scripts/zh-check.mjs` 与 `node scripts/zh-status.mjs` 校验。

`docs/` 下的文档页面（每个 skill 一页，发布在 aihero.dev）、`.agents/` 下的协作约定与 ADR、`CONTRIBUTING.md`、`SCOPE.md` 也都已译成中文；结构、章节顺序与链接规则与上游一致，指向本仓库的链接改用 `ymchen/skills`。

## 贡献

欢迎通过 Issue 或 Pull Request 反馈译文问题。贡献流程见 [CONTRIBUTING.md](./CONTRIBUTING.md) 与 [SCOPE.md](./SCOPE.md)。

上游项目的提交统计、发行说明致谢和本中文译本维护者见 [CONTRIBUTORS.md](./CONTRIBUTORS.md)。

## 原版 README 翻译

我每天用于真实工程工作的 agent skills，不是 vibe coding。

开发真实应用很难。GSD、BMAD、Spec-Kit 这类方法试图通过接管流程来帮你。但它们在接管流程的同时，也拿走了你的控制权，并让流程里的 bug 更难解决。

这些 skills 被设计得小、易改、可组合。它们适用于任何模型，背后是数十年的工程经验。你可以 hack 它们，让它们变成自己的东西。

如果你想跟进这些 skills 的更新，以及我后续创建的新 skill，可以加入大约 60,000 名开发者订阅的 newsletter：

[订阅 Newsletter](https://www.aihero.dev/s/skills-newsletter)

### 安装（30 秒 setup）

Plugin 会自我更新；skills.sh 把可编辑文件复制进你的项目，更新由你手动完成。每个 agent 只选一种方式：两种都装会让每个 skill 被安装两次。

#### 1. 获取 skills

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add ymchen/skills
claude plugin install mattpocock-skills@mattpocock
```

默认自动更新。上游英文原版位于官方 marketplace（`claude plugin install mattpocock-skills@claude-plugins-official`）；中文版通过本仓库自己的 marketplace 安装。

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add ymchen/skills
codex plugin add mattpocock-skills@mattpocock
```

启动时自动更新。

</details>

<details>
<summary><strong>GitHub Copilot</strong>（CLI 与 VS Code）</summary>

```bash
copilot plugin marketplace add ymchen/skills
copilot plugin install mattpocock-skills@mattpocock
```

然后一次性地把下面内容加进 `~/.copilot/settings.json`：

```json
{
  "extraKnownMarketplaces": {
    "mattpocock": { "source": { "source": "github", "repo": "ymchen/skills" }, "autoUpdate": true }
  }
}
```

在 VS Code 中运行 **Chat: Install Plugin From Source**，输入 `https://github.com/ymchen/skills`。它会每日更新。

</details>

<details>
<summary><strong>Gemini CLI</strong>（手动更新）</summary>

```bash
gemini skills install https://github.com/ymchen/skills.git --path skills/engineering
gemini skills install https://github.com/ymchen/skills.git --path skills/productivity
```

更新时重新运行这两条命令。

</details>

<details>
<summary><strong>其他任何 agent，或想要可编辑文件</strong>（手动更新）</summary>

```bash
npx skills@latest add ymchen/skills -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose
```

安装器询问要取哪些 skills 时，确保包含 `setup-matt-pocock-skills-zh`。更新：运行 `npx skills@latest update`，并重新运行 `add` 以获取新增的 skills。

若要把某个 skill 精确安装到某个 commit 上的版本，请固定安装器版本并使用完整 SHA：

```bash
npx skills@1.10.1 add https://github.com/ymchen/skills/tree/<full-sha>/skills/engineering/domain-modeling-zh --copy
```

`skills-lock.json` 会记录它来自哪个 commit。

</details>

#### 2. 运行 `/setup-matt-pocock-skills-zh`

在你的 agent 中，每个 repo 运行一次。它会：

- 询问你要使用哪个 issue tracker（GitHub、GitLab、local files，或任何你描述的其他方式）
- 询问你 triage issues 时使用哪些 labels（`/triage` 会使用这些 labels）
- 询问要把创建的 docs 保存到哪里

#### 3. 完成，即可开始使用。

### 为什么这些 Skills 存在

我创建这些 skills，是为了解决我在 Claude Code、Codex 和其他 coding agents 中反复看到的常见失败模式。

#### #1: Agent 没有做我想要的东西

> "No-one knows exactly what they want"
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**问题**：软件开发中最常见的失败模式是 misalignment。你以为开发者理解了你想要什么；等看到做出来的东西，才发现对方完全没理解。

AI 时代也是一样。你和 agent 之间存在沟通缺口。修复方式是一次 **grilling session**，让 agent 针对你要构建的东西提出详细问题。

**解决方式**是使用：

- [`/grill-me-zh`](./skills/productivity/grill-me-zh/SKILL.md) - 用于非代码场景
- [`/grill-with-docs-zh`](./skills/engineering/grill-with-docs-zh/SKILL.md) - 与 [`/grill-me-zh`](./skills/productivity/grill-me-zh/SKILL.md) 类似，但会加入更多文档能力（见下文）

这些是我最常用的 skills。它们帮助你在开始前和 agent 对齐，并深入思考你要做的变更。每次想做变更时都值得使用。

#### #2: Agent 太啰嗦

> With a ubiquitous language, conversations among developers and expressions of the code are all derived from the same domain model.
>
> Eric Evans, [Domain-Driven-Design](https://www.amazon.co.uk/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215)

**问题**：项目开始时，开发者和真正使用软件的人（domain experts）通常说着不同语言。

我在 agents 身上也感受到同样张力。Agents 往往被丢进一个项目，然后被要求边做边弄懂术语。于是它们用 20 个词解释本来 1 个词就够的东西。

**解决方式**是 shared language。它是一份帮助 agents 解码项目术语的文档。

<details>
<summary>
示例
</summary>

这是我 `course-video-manager` repo 中的一个 [glossary](https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md) 示例（文件在该 pinned commit 中仍名为 `CONTEXT.md`，出自这些 skills 重命名这一约定之前）。哪一个更容易读？

- **BEFORE**: "There's a problem when a lesson inside a section of a course is made 'real' (i.e. given a spot in the file system)"
- **AFTER**: "There's a problem with the materialization cascade"

这种简洁性会在一次又一次 session 中持续回报。

</details>

这已经内置在 [`/grill-with-docs-zh`](./skills/engineering/grill-with-docs-zh/SKILL.md) 中。它是一场 grilling session，同时帮助你和 AI 建立 shared language，并把难解释的决策记录到 ADR 中。

很难解释这件事有多强。它可能是这个 repo 里最酷的技术之一。试试看就知道。

> [!TIP]
> Shared language 除了减少啰嗦，还有很多其他好处：
>
> - **变量、函数和文件命名更一致**，因为都使用 shared language
> - 因此 **agent 更容易浏览 codebase**
> - Agent 也会 **花更少 tokens 思考**，因为它能使用更简洁的语言

#### #3: 代码跑不起来

> "Always take small, deliberate steps. The rate of feedback is your speed limit. Never take on a task that’s too big."
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**问题**：假设你和 agent 已经对要构建什么达成一致。那如果 agent 仍然产出一堆不能用的东西呢？

这时要看你的 feedback loops。没有对生成代码真实运行情况的反馈，agent 就是在盲飞。

**解决方式**：你需要常规的一组 feedback loops：static types、browser access 和 automated tests。

对 automated tests 来说，red-green-refactor 循环非常关键。Agent 先写一个失败测试，再修到测试通过。这能给 agent 稳定反馈，最终得到更好的代码。

我做了一个可以放进任何项目的 **[`/tdd-zh`](./skills/engineering/tdd-zh/SKILL.md) skill**。它鼓励 red-green-refactor，并给 agent 足够多关于好测试和坏测试的指导。

调试方面，我也做了一个 **[`/diagnosing-bugs-zh`](./skills/engineering/diagnosing-bugs-zh/SKILL.md)** skill，把最佳调试实践包装成一个纪律化、逐阶段把关的循环。

#### #4: 我们做出了 Ball Of Mud

> "Invest in the design of the system _every day_."
>
> Kent Beck, [Extreme Programming Explained](https://www.amazon.co.uk/Extreme-Programming-Explained-Embrace-Change/dp/0321278658)

> "The best modules are deep. They allow a lot of functionality to be accessed through a simple interface."
>
> John Ousterhout, [A Philosophy Of Software Design](https://www.amazon.co.uk/Philosophy-Software-Design-2nd/dp/173210221X)

**问题**：大多数用 agents 构建的应用都复杂且难以修改。因为 agents 能极大加速编码，它们也会以空前速度加速软件熵增。Codebase 会变得越来越复杂。

**解决方式**是 AI-powered development 的一种新办法：关心代码设计。

这些 skills 的每一层都内置了这种思路：

- [`/to-spec-zh`](./skills/engineering/to-spec-zh/SKILL.md) 会在创建 spec 前追问你准备改动哪些 modules

更重要的是，[`/improve-codebase-architecture-zh`](./skills/engineering/improve-codebase-architecture-zh/SKILL.md) 会扫描 codebase 中的 deepening opportunities，把候选项交到你手上。我建议每隔几天就在你的 codebase 上跑一次。它是一次 survey，不是 rescue：在一个真正老旧的 codebase 上它能找出真实的候选项，但不会替你把 mud 解开。

#### 摘要

软件工程基本功比以往任何时候都更重要。这些 skills 是我把这些基本功压缩成可重复实践的一次尝试，目标是帮你交付职业生涯中最好的应用。

### 参考

这些 skills 按一个维度区分：谁能调用它们。**User-invoked** skills 只有在你输入名称时才能触达（例如 `/grill-me`）；它们的工作是编排。**Model-invoked** skills 可以由你调用，也可以在任务匹配时由 agent 自动触达；它们承载可复用纪律。User-invoked skill 可以调用 model-invoked skills，但不能调用另一个 user-invoked skill。

#### Engineering

我每天用于代码工作的 skills。

**User-invoked**

- **[ask-matt-zh](./skills/engineering/ask-matt-zh/SKILL.md)** - 询问当前情境适合哪个 skill 或 flow；它是本仓库 user-invoked skills 的 router。
- **[grill-with-docs-zh](./skills/engineering/grill-with-docs-zh/SKILL.md)** - 追问式访谈，同时构建项目的 domain model、打磨术语，并内联更新 `GLOSSARY.md` 与 ADRs。
- **[triage-zh](./skills/engineering/triage-zh/SKILL.md)** - 通过 triage roles state machine 推进 issues。
- **[improve-codebase-architecture-zh](./skills/engineering/improve-codebase-architecture-zh/SKILL.md)** - 扫描 codebase 中的 deepening opportunities，生成可视化 HTML report，然后围绕你选中的候选项继续 grilling。
- **[setup-matt-pocock-skills-zh](./skills/engineering/setup-matt-pocock-skills-zh/SKILL.md)** - 配置 issue tracker、triage labels 和 domain docs 布局。每个 repo 运行一次。
- **[to-spec-zh](./skills/engineering/to-spec-zh/SKILL.md)** - 把当前对话整理成 spec 并发布到 issue tracker。不做访谈，只综合已经讨论过的内容。
- **[to-tickets-zh](./skills/engineering/to-tickets-zh/SKILL.md)** - 把计划、规格说明或当前对话拆成可独立交付和验证的实现任务，标明前置依赖，在本地文件或真实 tracker 上发布。
- **[implement-zh](./skills/engineering/implement-zh/SKILL.md)** - 基于 spec 或 ticket 集合实现一段工作，在预先约定的 seams 处驱动 `/tdd`，并在提交前以 `/code-review` 收尾。
- **[implement-spec-zh](./skills/engineering/implement-spec-zh/SKILL.md)** - 在单一 integration branch 上实现整份 spec。把 tickets 当作 task graph 来推进，在 ready frontier 上并行运行 implementer subagents 以最大化并发，最后以 `/code-review` 收尾。
- **[wayfinder-zh](./skills/engineering/wayfinder-zh/SKILL.md)** - 把超出单个 agent session 的大块工作规划成 issue tracker 上的 decision tickets 共享 map，逐一解决直到通往 destination 的路清晰。
- **[retro-zh](./skills/engineering/retro-zh/SKILL.md)** - 一次 session 结束后，针对 coding agent 的环境（navigation、automated checks、coding standards、steering files、tooling）提出改进建议，最严重的排最前。

**Model-invoked**

- **[prototype-zh](./skills/engineering/prototype-zh/SKILL.md)** - 构建 throwaway prototype 来回答一个设计问题：state/logic 问题产出一个可分享的单一 HTML 文件，或产出几个可从同一路由切换的 radically different UI 变体。
- **[diagnosing-bugs-zh](./skills/engineering/diagnosing-bugs-zh/SKILL.md)** - 面向棘手 bug 和性能回退的纪律化诊断循环：构建一个会对这个 bug 变红的 feedback loop → minimise → hypothesise → instrument → fix → regression-test。
- **[research-zh](./skills/engineering/research-zh/SKILL.md)** - 对照 high-trust primary sources 调研问题，并把带引用的 findings 保存为 Markdown 文件。
- **[tdd-zh](./skills/engineering/tdd-zh/SKILL.md)** - 使用 red-green-refactor 循环做 test-driven development；一次一个 vertical slice 地构建功能或修复 bug。
- **[domain-modeling-zh](./skills/engineering/domain-modeling-zh/SKILL.md)** - 主动构建和打磨项目 domain model：挑战术语、用 edge-case scenarios 做压力测试，并内联更新 `GLOSSARY.md` 与 ADRs。
- **[codebase-design-zh](./skills/engineering/codebase-design-zh/SKILL.md)** - 设计 deep modules 的共享纪律和词汇：小 interface、clean seam、通过 interface 测试。
- **[code-review-zh](./skills/engineering/code-review-zh/SKILL.md)** - 对 fixed point 以来的 diff 做双轴 review：Standards 与 Spec 分开检查，并用并行 sub-agents 运行。
- **[pr-zh](./skills/engineering/pr-zh/SKILL.md)** - PR 正文应有的形态：用最小的可视化 summary 讲清变更，附上证明它有效的 before/after 证据，再做一次合并风险判断（单向门还是双向门，外加 blast radius）。
- **[wizard-zh](./skills/engineering/wizard-zh/SKILL.md)** - 生成一个交互式 bash wizard，带人走过只有人才能完成的步骤：provisioning infrastructure、设置 credentials 或 CI secrets、操作陌生的第三方 dashboard，或执行一次性 migration/cutover。

#### Productivity

通用工作流工具，不限于代码。

**User-invoked**

- **[grill-me-zh](./skills/productivity/grill-me-zh/SKILL.md)** - 围绕计划或设计持续追问，直到 design tree 的每个分支都被解决。
- **[handoff-zh](./skills/productivity/handoff-zh/SKILL.md)** - 把当前对话压缩成 handoff document，让另一个 agent 可以继续。
- **[teach-zh](./skills/productivity/teach-zh/SKILL.md)** - 使用当前目录作为 stateful teaching workspace，在多个 sessions 中教用户一个新 skill 或概念。
- **[to-questionnaire-zh](./skills/productivity/to-questionnaire-zh/SKILL.md)** - 把一个你自己答不了的 decision 变成一份 Markdown questionnaire，交给唯一能回答它的人：异步填写，或在一次会议里一起完成。它追问的是“发送”本身（发给谁、你想拿回什么），而不是主题。
- **[wait-what-zh](./skills/productivity/wait-what-zh/SKILL.md)** - 某条消息没讲明白的瞬间就发它。agent 会补上你缺的 context，用平实的语言重新表述，并使用你 `GLOSSARY.md` 里的词汇。

**Model-invoked**

- **[grilling-zh](./skills/productivity/grilling-zh/SKILL.md)** - 围绕计划、decision 或 idea 持续访谈用户，直到 design tree 的每个分支都被解决。它是 `grill-me`、`grill-with-docs`、`triage`、`wayfinder` 和 `improve-codebase-architecture` 背后的可复用访谈 primitive。
- **[writing-for-agents-zh](./skills/productivity/writing-for-agents-zh/SKILL.md)** - 为 agents 编写文档：skills、AGENTS.md/CLAUDE.md，以及任何 agent 通过 pointer 到达的文档。
