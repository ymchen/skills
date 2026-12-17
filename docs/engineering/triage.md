## 它做什么

`triage` 会处理你项目 issue tracker 上的 issue。它让每个 issue 走过一个小型状态机，其中是各种 **triage 角色**（一个类别角色和一个状态角色）。每个 issue 最终会落在三种结果之一：一份 agent-ready 的 brief，一个给报告者的具体问题，或一个已经关闭并记录原因的 issue。

它只适用于**不是你创建的** issue。也就是说：原始的 bug 报告、外来的功能请求，或者一份未经预告就出现的外部 pull request，都是从外部进入 tracker 的工作，无论报告者把它留成什么形态。[任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket) 来自 [to-tickets](https://aihero.dev/skills-to-tickets)，已经是 agent-ready，所以如果你对它们运行 `triage`，就浪费了这份工作。规则很简单：`/triage` 只用于外来的 issue，不用于你自己创建的 issue。

它也和手动打 label 不同，因为它先给出建议，然后等待。它会告诉你它对类别和状态的判断及理由，以及它在代码库里发现的东西，在你发话之前不会应用任何东西。

## 何时使用

输入 `/triage`，然后用平实的语言描述你想要什么，就能调用它。[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自己主动使用它。例如：“Show me anything that needs my attention”、“let's look at #42”、“move #42 to ready-for-agent”。

| 你手上有什么 | 该去哪里 |
| --- | --- |
| 一个塞满别人原始报告的 tracker | `/triage` |
| 你自己有一个粗略的想法，还没写下来 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |
| 一场已经谈妥、要转成 [spec](https://www.aihero.dev/ai-coding-dictionary/spec) 的对话 | [to-spec](https://aihero.dev/skills-to-spec) |
| 一份要拆成 agent-ready 任务（ticket）的 spec | [to-tickets](https://aihero.dev/skills-to-tickets) |
| 一个已经确认、需要找根因而非打 label 的 bug | [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs) |

## 前置条件

`triage` 会读写你的 issue tracker，所以必须先由 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 配置好该 tracker 及其 label 词汇表。下文中的角色名称是**规范名**（canonical）。你 tracker 里的 label 字符串可能与此不同，setup 会提供映射。如果你的 tracker 已经一字不差地使用了这些规范名，那你就既不需要映射，也不需要配置。

tracker 的配置还决定外部 pull request 是否算作 request surface，以及谁算作外部。这个开关默认关闭，setup 也不再询问它。要把 PR 纳入范围，请在 `docs/agents/issue-tracker.md` 里打开它。

## 状态机

每个经过 triage 的条目最后都恰好带有一个类别角色和一个状态角色。类别有两个：`bug`（某样东西坏了）和 `enhancement`（新功能或改进）。状态有五个：

| 状态 | 含义 |
| --- | --- |
| `needs-triage` | 需要你来评估。没有 label 的 issue 通常先落在这里。 |
| `needs-info` | 等待报告者。对方回复后回到 `needs-triage`。 |
| `ready-for-agent` | 已经完整说明，并附有一份 agent brief。一个 [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) agent 可以接手。 |
| `ready-for-human` | 同样的 brief，再加上 agent 为什么做不了：判断、外部访问、手动测试。 |
| `wontfix` | 已关闭，并记录了原因。 |

这就是全部的词汇。每条恰好一个状态角色的规则让查询保持简单。状态也是这个 [skill](https://www.aihero.dev/ai-coding-dictionary/skill) 中被要求最多的地方。用户要求过：给已说明清楚但被另一个 issue 阻塞的工作一个状态；给等待未来触发的工作一个 `deferred` 状态；以及一个终态 `implemented`。这些都没有发布。见下面的问题。

`wontfix` 有三种情况。区分它们很重要，因为只有其中一种会写入知识库：

| 你为什么关闭它 | 会发生什么 |
| --- | --- |
| 已经实现 | 一条评论，指向该功能现在所在的位置。不要在 `.out-of-scope/` 里写任何东西，因为它是已经构建好的功能，不是被拒绝的请求，放在那里的文件会破坏去重检查。 |
| 被拒绝的 bug | 礼貌地解释，然后关闭。 |
| 被拒绝的 enhancement | 在 `.out-of-scope/` 里写一个文件，从关闭评论链接过去，然后关闭。 |

`.out-of-scope/` 里每个被拒绝的**概念**对应一个 markdown 文件，而不是每个 issue 一个。每个文件是一份简短的设计文档，不是数据库中的一行。它说明被拒绝的是什么、为什么被拒绝，并列出所有提出过这个需求的 issue。`triage` 在评估任何东西之前会先读整个目录。它按概念匹配，而不是按关键词，所以 “night theme” 能匹配到 `dark-mode.md`。找到匹配时，它会向你展示旧的决定，并问你是否仍然同意，而不是从头再争论一遍这个请求。

## 先核实，再写 brief

在任何 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 之前，`triage` 会检查这个说法是否成立。对 bug，它按报告者的步骤复现。对 PR，它检出该分支并运行相关测试。然后报告三种结果之一：

- 已确认，并附上代码路径。
- 复现失败。
- 细节不足，无法尝试。这是最强的 `needs-info` 信号。

同一轮里，它还会针对代码库做另外两项检查。**冗余**检查问这个功能是否已经实现，并按领域概念而不是报告者的措辞去搜索。**先前拒绝**检查问 `.out-of-scope/` 是否已经说过不行。两项检查成本都很低，任何一项命中都会产生一个 `wontfix`。

所有这些工作都是为了做好一样产物：**agent brief**。这是 issue 移到 `ready-for-agent` 时 `triage` 发布的结构化评论。`triage` 发布之后，brief 就是契约，原始报告只是 context。brief 追求的是**持久**而不是精确，因为 issue 可能在 `ready-for-agent` 中停留数周，而代码会变。所以 brief 会写类型、签名和行为契约，绝不写文件路径或行号。经过确认的复现，能写出一份比猜测强得多的 brief。

## PR 就是附加了代码的 issue

如果 tracker 把外部 pull request 当作 request surface，它们就走同一个状态机，使用相同的类别、状态和转换。这些状态对应的是 diff。`ready-for-agent` 表示 brief 已附上，并且 agent 应该对代码采取下一步。`ready-for-human` 表示某个人可以合并它。PR 上的 brief 描述的是现有 diff 还剩下什么要做，而不是怎样从零开始把东西做出来。

发现阶段只显示*外部* PR，因为协作者正在进行的 branch 不属于 triage 工作。这个筛选只适用于发现阶段。如果你明确说出了一个 PR，不论作者是谁，`triage` 都会处理它。

## 常见问题

**我运行了 `/to-spec` 和 `/to-tickets`，现在那些任务（ticket）就放在那里没有被 triage。我要对它们运行 `/triage` 吗？**
不用。它们已经是 agent-ready。`to-tickets` 在发布时会给它们应用 `ready-for-agent` label，所以 AFK runner 不用再走一轮就能接走它们。遇到这个问题的用户跑完 spec flow 后，看到输出上是 `needs-triage`，他们的 AFK runner 就把所有东西都忽略了。`triage` 是处理外来工作的入口。spec flow 是你自己发起的工作的通道。两者在 `ready-for-agent` 汇合，不会更早。

**既然现在有了 `to-spec` → `to-tickets` → `implement` 流程，`triage` 还有意义吗？**
只有当你有外来工作时才用得上。`triage` 比那条流程更早，做的也是不同的事：它处理别人提交的报告。如果你 tracker 里的一切都来自你自己的规划，你会很少用到它。如果你维护任何公开的东西，或者你的团队会向你提 bug，那么这类工作就从这里开始。主要用途是接收外部贡献者 issue 的开源 repo。

**agent 尝试应用 `ready-for-agent`，`gh` 说这个 label 不存在。**
这是一个已知的未解决 bug（[#616](https://github.com/mattpocock/skills/issues/616)）。`setup-matt-pocock-skills` 会把 label 词汇表写进 `docs/agents/triage-labels.md`，但不会在你的 tracker 里创建这些 label。你自己用 `gh label create` 或 tracker 的 UI 一次性创建五个状态 label 和两个类别 label，错误就会消失。该 issue 链接到一个尚未合并的社区修复分支。

**五个状态不够用。blocked、deferred 或 implemented 呢？**
这是这个 skill 被提交次数最多的缺口。它有三种形式：

- 一个已经完整说明、但要等另一个 issue 关闭的 issue（[#139](https://github.com/mattpocock/skills/issues/139)）。报告者说在这种情况下 `ready-for-agent` “技术上没错”，却有误导性，agent 会接走它然后卡住。
- 已经打算做、但要等某个触发条件的未来工作，所以目前还不可执行（[#297](https://github.com/mattpocock/skills/issues/297)）。
- 一个表示 “已实现，等待验证” 的终态。没有它，AFK runner 会再次把已经完成的任务（ticket）排进队列。

blocked 的情况被承认是真的，但名字还没定（`blocked` 还是 `paused`）。这些都没有发布。变通的做法是：人们在类别旁边加一个 repo 本地的额外 label。这样状态那一格就填上了准确的值，但这个 skill 并不知道那个额外的 label。有一个社区 fork 更进一步，加了 `needs-slicing`、`tracking` 和 effort label。那确实管用，但那是那个 fork 的做法，不属于这个 skill。

**它和 `/diagnosing-bugs` 有什么区别？**
这里的验证步骤故意做得很浅。它回答的是 “这是真的吗，大概在哪里”，不去找根因。如果一个 bug 不能按报告者的步骤在几分钟内复现，就用 `needs-info`；如果你想现在调查，就用 [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)。两个 skill 的文本目前都还没提到对方。有用户报告了这个缺口，它至今仍未解决。

**我可以拿整个 backlog 指给它，然后让它自己跑吗？**
你可以这么要求，但要注意它读的是什么。“展示需要关注的内容”那一轮只是用于*筛选*的廉价列表。你挑一个 issue，然后 `triage` 才去收集这个 issue 的完整 [context](https://www.aihero.dev/ai-coding-dictionary/context)。如果你一次跑二十个 issue，agent 可能把这份廉价列表当作唯一的证据，而且不会告诉你。这个列表会返回 issue 正文，但不返回评论。有一位用户正好遇到了这种情况：三个 issue 早就有评论说 “已经修好，建议关闭”，结果三个都收到了新的 agent brief。做批量处理时，要明确说明它必须读每个 issue 的评论。

**它能用于 Linear，或 GitHub Issues 之外的其他系统吗？**
能。tracker 是配置，不是写死的假设。人们在 Linear（通过 `linear` CLI）、GitLab，以及 `.scratch/` 下的普通 markdown 文件上运行它。一种常见分工是 Linear 管 issue 和规划，GitHub 管代码和 PR。这时说 “issue tracker” 的 skill 就映射到 Linear，说 “PR” 的 skill 就映射到 GitHub。本地 markdown tracker 有一个未解决的模板 bug：生成的文件里验收标准可能出现两次，一次在顶层，一次在 agent brief 里面（[#200](https://github.com/mattpocock/skills/issues/200)）。

## 它正常工作的标志

- 它经手的每个条目最后都恰好有一个类别角色和一个状态角色，绝不会是零个，也绝不会是两个互相冲突的状态。
- 它给出带理由的建议，然后就停下。它不会改完 issue 的 label 就走。
- 在任何东西到达 `ready-for-agent` 之前，它已经复现了 bug，或者检出并运行了 PR。
- 它写的 brief 会写明类型和行为，不包含文件路径，也不包含行号。
- 你六个月前拒绝过的请求再次出现时，它会告诉你，并引述当初的理由，而不是重新 triage 一遍。
- 它发布的每条评论都以 `> *This was generated by AI during triage.*` 开头。

## 它在整体中的位置

`triage` 是一条**入口**，不是主链中的一步。主流程从你自己的想法开始（grill、spec、任务（ticket）、implement、review）。`triage` 是并行的另一条通道，处理来自别人的工作。两条通道最后到同一个地方：一个打了 `ready-for-agent` label、带 brief 的 issue。[implement](https://aihero.dev/skills-implement) 接手它的方式，和接手来自 [to-tickets](https://aihero.dev/skills-to-tickets) 的任务（ticket）一样。当一个请求需要更多细节才能让 `triage` 写出 brief 时，`triage` 会同时运行 [grilling](https://aihero.dev/skills-grilling) 和 [domain-modeling](https://aihero.dev/skills-domain-modeling)，一次只问一轮问题，这样你在做决策时，它会把决策记录到 `GLOSSARY.md` 和 ADRs 里。当你不确定自己走的是哪条通道时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
