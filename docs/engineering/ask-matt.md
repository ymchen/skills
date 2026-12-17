## 它做什么

`ask-matt` 是本仓库所有 skill 之上的路由器。你描述自己身处的状况（一个无从下手的想法、一堆涌来的 bug 报告、一个跑了很久的 [session](https://www.aihero.dev/ai-coding-dictionary/session)），它就会点名适合的 skill 或 skill 序列，并指出这个序列中需要人做决定的地方在哪里。

它只给建议，然后停下。它不会拷问，不会写 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)，不会打开文件，也不会触发它刚点名的 skill；你拿到的只是下一步要输入的内容，由你自己输入。它还只是一张手写的本仓库 skill 地图，而不是对你已安装内容的扫描，所以它不会为你自己的 skill 或别的作者的 skill 做路由。

## 何时使用

你需要输入 `/ask-matt` 来调用它；agent 不会主动使用它。

| 你的处境 | 路由器给出的结果 |
| --- | --- |
| 有一个想法，不知道从哪里开始 | 主流程的起点，以及这次构建是否小到可以跳过 spec |
| 别人送来的 bug 和请求 | [triage](https://aihero.dev/skills-triage) 这个入口，以及为什么你自己生成的 [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) 不属于它 |
| 两个看起来可以互换的 skill | 它们之间的界线，而且通常是一条具体的判断标准，而不是口味问题。[grill-me](https://aihero.dev/skills-grill-me) 还是 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，取决于你是否已经在一个工作目录里；[grill-with-docs](https://aihero.dev/skills-grill-with-docs) 还是 [wayfinder](https://aihero.dev/skills-wayfinder)，取决于这项工作能否装进一个 session |
| 一个很长的 session，以及关于 [context](https://www.aihero.dev/ai-coding-dictionary/context) 的决定 | 在阶段边界上，五个选项排成的一棵有序决策树 |
| 你已经选定了一个 skill | 没什么有用的。直接调用那个 skill。 |

## 前置条件

路由器只点名 skill，并不安装它们。它指到的每一个 skill 都必须已经安装，建议才可执行，而且它只认识本仓库中被推广的 skill。

依赖 tracker 的路线（triage、`to-spec`、`to-tickets`、`implement`）假定 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 已经在仓库里配置好了 issue tracker。即使还没配置，路由器照样会推荐这些路线。

## 流程，而非 skill

这个 skill 的领头词是 **flow**，即一条*穿过*各个 skill 的路径，而不是某个单独的 skill。你说出自己的处境时，路由器会把你放到某条 flow 的某一步上。这与「这是与你关键词匹配的 skill」是不同的回答。路线共有五种，这个 skill 本身对它们有完整的描述：

- **主流程**，从想法到发布。grill、spec、tickets、implement（一次一个 ticket，或者用 [implement-spec](https://aihero.dev/skills-implement-spec) 并行处理整个任务图），review，然后 [retro](https://aihero.dev/skills-retro)，它把构建过程中学到的东西反馈回 agent 的环境。它有两个分支。一个是原型绕道，用于某个问题需要可运行的代码才能定论的时候。另一个是 spec-and-tickets 的拆分，只有当这次构建跨越不止一个 session 时，它的代价才值得。
- **入口（on-ramps）**，用于那种会先产生工作、再汇入主流程的处境：涌来的 bug 报告、某个东西坏了，或者一项模糊过头、庞大到无法在一个 session 里装下的工作。
- **代码库健康**，属于维护而不是功能开发。[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 会审视代码里可以加深模块的机会，它找到的每一个机会都作为一个想法重新进入主流程。
- **独立 skill（standalones）**，它们不在任何 flow 上，单独使用：原型、问卷、调研。
- **底下的一层词汇表**，是当问题出在词语而不是流程时，其他 skill 会拉进来的两份参考资料。

## 阶段边界

这个 skill 的另一个核心概念是 **阶段边界（phase boundary）**。阶段是 session 里的一块工作（[grilling](https://www.aihero.dev/ai-coding-dictionary/grilling)、实现、QA），而两个阶段之间的边界，是「这份上下文该怎么办？」这个问题唯一该出现的地方。阶段进行中没有什么可决定的：继续，或者把剩下的工作拆给 [subagents](https://www.aihero.dev/ai-coding-dictionary/subagent)。

| 选项 | 什么时候选它 |
| --- | --- |
| **继续（Continue）** | 下一个阶段需要这一阶段原封不动的内容，或者你还有 [smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone) 可用。它是唯一能让这个 session 保持为 [primary source](https://www.aihero.dev/ai-coding-dictionary/primary-source) 的做法，所以先排除它 |
| **`/clear`** | 你身后的一切都可以丢掉。这是最便宜的选项，而且如果你错了就无法撤销 |
| **[handoff](https://aihero.dev/skills-handoff)** | 有东西需要带走：一个新的 [harness](https://www.aihero.dev/ai-coding-dictionary/harness)、一个新目录、一位同事、阶段中途分叉出去的一项旁支任务 |
| **Subagent** | 任务的范围收得足够紧，可以在你 [away from the keyboard](https://www.aihero.dev/ai-coding-dictionary/afk) 的状态下运行 |
| **`/compact`** | 以上都不是。这是默认选项，决策树常常就停在这里 |

人们常常会把其中两个弄错，所以路由器给出的是顺序，而不只是一份清单。`/handoff` 看起来是在上下文窗口之间移动的通用办法，其实不是。它给你的只有可移植性。`/compact` 是树里的最后一个选项，不是第一个，因为它上面的四个选项每一个都更便宜或更精确。

## 常见问题

**难道没有一个按正确顺序排列的 skill 列表吗？**

人们一直在 README 里要这样一份列表。这个 skill 就是那份列表。一张静态表格会说 `wayfinder → to-spec → to-tickets → implement → code-review → retro`，而在大多数情况下那是错的。重要的是那几个分支：有没有代码库、这次构建是否跨越多个 session、靠谈话能否解决这个疑问。代价是路由器靠手工维护，所以会落后于仓库。`/grilling` 早就上线了，路由器很久之后才提到它。

**它告诉我有一半的 skill 没有安装。**

这是一个已知 bug，至今没有修复。路由器带你走的大多数 skill 都设置了 `disable-model-invocation: true`，这意味着 harness 会把它们排除在注入 agent 上下文的 skill 列表之外。agent 把那份列表当成完整的，于是报告说它们不存在。在一个有人报告的 session 里，它宣布整个 spec-and-tickets 流程都不存在，并改道去用光秃秃的 `/grilling` 和 `/tdd`。这个插件的 27 个 skill 中有 16 个带了该标记，所以这是常见情况而非边缘情况。它们其实已经安装。照常输入 slash command，或者查看 `.claude-plugin/plugin.json`，它才是判断某个 skill 是否存在的权威。

**它描述了一个 skill 的行为，但那个 skill 并不是这么做的。**

这也同样是一个真实的 bug，也同样没有修复。路由器回答时依据的是自己为每个 skill 写的一句话摘要，而不是那个 skill 本身。一份详细的报告在单个 session 里追踪到三起实例，其中一次只凭「把讨论串变成 spec」这句摘要就建议跳过 [to-spec](https://aihero.dev/skills-to-spec)。路由器从未打开过 `to-spec/SKILL.md`。每一次它都是在用户反驳之后才去核实，从不会主动核实。在那里跳过 `to-spec` 的代价是错过一次真正的 seam 检查，产出的 ticket 也少算了工作量。当路由器就另一个 skill 说出某种你会据此行动的说法时，先让它打开那个 `SKILL.md`。对于这张地图完全没有覆盖的问题也是如此，比如是否使用 [plan mode](https://www.aihero.dev/ai-coding-dictionary/agent-mode)：那个答案是 [model](https://www.aihero.dev/ai-coding-dictionary/model) 的推断，不是这里写下的内容。

**为什么它是一段段散文，而不是编号清单？**

这个抱怨有道理。有一个 open issue 认为大多数路由都是确定性的，而叙述式的写法让人难以扫读。没有人拦着你要求压缩形式：说「直接给我序列」就能得到序列。散文承载的是带条件的那部分：有哪些分支、哪里需要人来做决定、步骤之间在哪里 clear 或 compact。扁平的清单恰恰丢掉了这些。

**它能为我的 skill 或别的作者的 skill 做路由吗？**

不能。已经有三份彼此独立的提案，想要一个读取本地 `skills/` 目录、从已安装内容中推荐的路由器。`ask-matt` 不是那样的东西。它只是某一套 skill 的手工维护地图，对你写的或从别处安装的 skill 一无所知。

**它让我去编辑一个 SKILL.md。**

这条建议往往是对的，但这样改很少能留下来。有人问它怎样才能让 [implement](https://aihero.dev/skills-implement) 关闭 ticket，得到的回答是往 skill 里加一行，随即就发现有问题。`npx skills update` 会覆盖这个文件，而且插件安装是只读的。把长期有效的行为写进你自己的 `CLAUDE.md` 或 `AGENTS.md`，或者在调用时说出来。你在提示词里做的改动能在更新后保留。人们就是这样把流程指向 Linear 而不是 GitHub，或者问它哪些 open ticket 可以并行跑。

**它点名了一个我没有的 skill，或者漏掉了一个我有的。**

在断定某个 skill 已经消失之前，先查 changelog 看它是否改过名。`writing-great-skills` 变成了 [writing-for-agents](https://aihero.dev/skills-writing-for-agents)，没有留别名；`to-prd` 变成了 [to-spec](https://aihero.dev/skills-to-spec)；`pathfinder` 变成了 [wayfinder](https://aihero.dev/skills-wayfinder)。有四个 skill 被彻底退役，并入了吸收它们的 skill：`ubiquitous-language`、`design-an-interface`、`qa` 和 `request-refactor-plan`。如果它漏掉了你有的某个 skill，那是前面说过的路由器自身滞后。

## 它正常工作的标志

- 它最后说出要输入什么，然后停在那里，而不是自己动手开始做。
- 它给出的路线会提到在哪里 clear 或 compact 上下文、在哪里需要你 review，而不只是一串 skill 名字。
- 两个 skill 很接近时，它会说明该用哪一个，以及为什么另一个不适合你。
- 它对其他 skill 行为做出的任何断言，都会在 trace 里显示为它读取了那个 skill 的 `SKILL.md`。
- 你从它交回的内容里认出自己的处境，而不是最接近的泛泛场景。

## 它在整体中的位置

`ask-matt` 是覆盖整套 skill 的**独立路由器**。它从来不是某条链上的一步。它指向每一条链，其他 docs 页面也都链回它，所以谁都不必重画这张图。从这里出发，你最常落到 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，也就是主流程的起点；或者 [triage](https://aihero.dev/skills-triage)，那是为送上门的工作而不是你发起的工作准备的入口。

对于它所描述的 skill 而言，它是 [secondary source](https://www.aihero.dev/ai-coding-dictionary/secondary-source)。路由器与某个 `SKILL.md` 有出入时，以 `SKILL.md` 为准。
