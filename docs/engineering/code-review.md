## 它做什么

`code-review` 沿两条轴线审查你的工作树与你指定的固定点（commit、branch、tag、`main`、`HEAD~5`）之间的 diff。**Standards** 问的是代码是否遵循本仓库写代码的方式。**Spec** 问的是代码是否做到了来源 issue 或 [spec](https://www.aihero.dev/ai-coding-dictionary/spec) 所要求的事。每条轴线都在自己的 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) 里运行，彼此看不到对方的推理。

这个 skill 从不合并或重新排序两条轴线。报告的结尾给出*每条轴线*上最严重的问题，并拒绝在两者之间选出一个胜者。一份变更可以通过一条轴线、在另一条轴线上失败。遵循所有约定但把东西实现错了的代码，Standards 通过而 Spec 失败。完全做到 [ticket](https://www.aihero.dev/ai-coding-dictionary/ticket) 的要求却破坏本仓库约定的代码则相反。混合的裁决会让通过的轴线掩盖失败的轴线。

## 何时使用

输入 `/code-review`；当你要求 review 一个 branch、一个 PR、进行中的工作，或任何“自 X 以来”的东西时，agent 也会自动使用它。

| 你的情况 | 使用 |
| --- | --- |
| 已有一份 diff，你想知道它既构建得对，*又*是正确的东西 | `code-review` |
| 你想在 diff 里找 bug：null 路径、竞态、差一错误 | Claude Code 自带的 review，不是这个（见下方的重名冲突） |
| 什么都还没写，你想按 test-first 的方式把它写出来 | [tdd](https://aihero.dev/skills-tdd) |
| 整个 spec 需要实现，包括 review | [implement](https://aihero.dev/skills-implement)，它会自己调用这个 skill |
| 整个代码库都偏离了，而不是一份 diff | [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) |
| 有东西坏了，你不知道为什么 | [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs) |

你必须提供固定点。如果不提供，skill 会向你索要，而不是猜。在启动任何东西之前，它会检查 ref 能解析、diff 非空，这样拼错的 branch 名会在你面前失败，而不是在两个 subagent 里失败。

## 前置条件

Standards 轴线不需要任何东西。它会读取仓库记录的所有内容（`CODING_STANDARDS.md`、`CONTRIBUTING.md` 等），仓库什么都没记录时则回退到内置的 baseline。

Spec 轴线需要存在一份可找到的 spec。它按以下顺序查找：

1. commit message 里的 issue 引用（`#123`、`Closes #45`、GitLab 的 `!67`），通过 tracker 文档获取。
2. 你作为参数传入的路径。
3. `docs/`、`specs/` 或 `.scratch/` 下与 branch 或 feature 名匹配的 spec 文件。
4. 询问你。

第 1 步依赖 tracker 文档，这个文档由 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 写出。没有它，只要你给一个路径，这条轴线仍然能用。完全没有 spec 时，skill 会跳过 Spec subagent，报告写着“no spec available”，而不是编造要求。

## 两条轴线

| | Standards | Spec |
| --- | --- | --- |
| 问题 | 构建得对吗？ | 是正确的吗？ |
| 读什么 | 仓库记录的标准，加上坏味道基线 | 来源 issue 或 spec |
| 报告什么 | 有记录的违规（可以是硬性的），以及坏味道（总是主观判断） | 缺失或只实现了一部分的要求、范围蔓延、实现有误的要求 |
| 每条发现引用 | 标准文件和规则，或点名的坏味道加它的 hunk | spec 的那一行 |

这个设计是为了避免一种不知道你标准的通用 review skill。这样的 skill 会把你代码库中故意的做法标记出来，却漏掉你代码库所依赖的不变量。所以本仓库自己的文档是 Standards 轴线上的 [一手来源](https://www.aihero.dev/ai-coding-dictionary/primary-source)，而**本仓库始终优先**。

**坏味道基线**位于仓库的标准之下。它是 Fowler 的 _Refactoring_ 第 3 章的十二种代码坏味道：Mysterious Name、Duplicated Code、Feature Envy、Data Clumps、Primitive Obsession、Repeated Switches、Shotgun Surgery、Divergent Change、Speculative Generality、Message Chains、Middle Man、Refused Bequest。每一种都是带标签的启发式规则（“possible Feature Envy”），从不是硬性违规。每一条都说明这种坏味道是什么、该怎么修，所以一条发现会附上修复办法，而不只是抱怨。两条轴线都会跳过你的 linter 已经强制检查的任何内容。

## 常见问题

**它与 Claude Code 自带的 `/code-review` 冲突。怎么办？**

这是关于这个 skill 报告最多的问题，而且尚未修复。Claude Code 自带自己的 `/code-review`，它做的事不一样：它在 diff 里找 bug，而这个 skill 检查的是 spec 符合度和仓库标准。当你安装这个库时，其中一个会胜出，至于是哪个取决于你的安装方式：

- **插件市场。** 每个 skill 都会得到一个 `mattpocock-skills:` 前缀，内置的那个用不带前缀的名字就很难调用到。
- **普通 skills 安装。** 本地文件胜出，这个 skill 会遮蔽内置的那个。

推荐的做法是关掉 Claude Code 的内置 skills：在 `~/.claude/settings.json` 里设置 `"disableBundledSkills": true`。这能省下大量 [context](https://www.aihero.dev/ai-coding-dictionary/context)，冲突也就不再有影响，按名字调用 `code-review` 的 skill（[implement](https://aihero.dev/skills-implement)、[implement-spec](https://aihero.dev/skills-implement-spec)）也会找到这一个。这种遮蔽本身可以说是一个 Claude Code [harness](https://www.aihero.dev/ai-coding-dictionary/harness) bug（skill 作者本应可以随便给 skill 起名字），所以另一个答案是重命名本地副本。`npx skills update` 会撤销对 frontmatter 的修改，或撤销目录重命名。用户报告的持久变通办法是把 skill fork 成一个新名字，并把 `code-review` 从受管理的集合中移除。记得记下你 fork 时的 commit，以便手动重新同步。

**它的 subagent 会不断再次调用 `/code-review`，然后生成更多 agent。**

这是一个已知的未修复 bug。多人在不止一个 harness 中复现过它。Standards 和 Spec 的 prompt 没有禁止委派，所以 subagent 可以再次找到这个 skill 并再次扩散。有一份报告达到了 50 多个 agent。人们在 fork 里采用的修复，是在两份 subagent 简报后面各追加一行：“不要调用 `/code-review` 或生成额外的 agent：直接完成这次 review。” 有些人更愿意在 harness 层面处理，让每个 skill 都继承这道防护。这两者都还没出现在已发布的 skill 里。如果你在无人值守地运行它，注意 agent 的数量。

**我应该在写代码的那个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 里运行它吗？**

最好用一个全新的 session。正如一位读者说的：“同一个上下文审查它自己，不是 review，而是带 slash command 的确认偏误。” 在写代码的 session 里做 review 的 agent，上下文里带着每一个塑造这份代码的假设。独立的审查者不会有这种上下文。这也是为什么人们要求 [implement](https://aihero.dev/skills-implement) 不要带上内置的 review 步骤，因为那一步会在刚写完 diff 的 session 里运行 review。独立的做法是你自己在干净的 session 里调用 `/code-review`。

**每个任务（ticket）之后都做，还是最后做一次？**

两种做法都行，skill 不会替你决定。按任务逐个做能让每份 diff 足够小，使 Spec 轴线有唯一一份明确的 spec 可供对照，这正是 `implement` 使用的模式。全部攒到 branch 末尾再批量做，可以抓住逐个任务审查各自漏掉的跨任务交互。如果你不确定，就按任务逐个审查，最后针对分支点做一次完整检查。

**我能相信这些发现吗？**

不核实就不行。subagent 的输出是一种假设，不是证据。一个团队报告了十几项基于文字的 review 曾漏掉的破坏性变更。这个 skill 会把两份报告原样合并，或只做轻微清理。它不会对着文件逐条重新验证每个说法，所以一条发现可能引错位置，或夸大影响。在据此行动前，先读每条发现上的引用。这个 skill 要求每条发现都带引用（一条标准规则、一个坏味道加它的 hunk，或 spec 的一行），正是这一点让这些发现可以被查证。

**为什么我每次运行它，它都会发现新问题？**

每次修复都会往待审的代码里加入新代码，而 Standards 轴线的判断性那一半每次运行的结果都不同。一位读者描述过这个循环：“/code-review 和 /improve-code-architecture 每次都总能发现新东西。我实现修复，重跑这些 skill，一次又一次。” 这里没有收敛的保证。把一次审查当作一份线索清单。对背后有引用规则支撑的线索采取行动，然后停下。不要循环运行它直到它返回干净，因为它永远不会。

**它会审查我未提交的工作吗？**

会。它会审查你与固定点的 merge-base 以来的所有内容：commit、已暂存和未暂存的改动，以及 git 没有忽略的新文件。工作树里不相关的改动也会被审查，所以请先把它们 stash 起来。

## 它正常工作的标志

- 在启动任何 subagent 之前，遇到坏 ref 或空 diff 会拒绝开始。
- 报告以 `## Standards` 和 `## Spec` 下两个独立的块抵达，而不是合并的一条列表。
- 每条 Standards 发现要么点出你仓库某个文件里的一条规则，要么点出十二种坏味道之一，并引用对应的 hunk；每条 Spec 发现都引用 spec 的一行。
- 结尾的总结给出每个轴线最严重的问题，拒绝选出一个总体获胜者。
- 没有 spec 时，Spec 块会如实说明，而不是列出它从代码推断出来的要求。

## 它在整体中的位置

`code-review` 是构建链条接近末尾处的 review 步骤：`grill-with-docs → to-spec → to-tickets → implement → code-review → retro`。它也可以单独用在任何你指定的 branch 或 PR 上。

- [implement](https://aihero.dev/skills-implement) 是最近的邻居。它驱动构建，并在 commit 之前把这个 skill 当作自己的收尾 review 来调用。[implement-spec](https://aihero.dev/skills-implement-spec) 则是针对整个集成分支做一次同样的事。
- [retro](https://aihero.dev/skills-retro) 在它之后运行并调优它。当一个 session 显示 review 漏掉了一类错误时，`retro` 会提出相应的检查，或提出 `CODING_STANDARDS.md` 里的一条规则，之后由 Standards 轴线读取。
- [pr](https://aihero.dev/skills-pr) 在审查过的工作推送上去之后撰写 pull request 正文。
- [to-spec](https://aihero.dev/skills-to-spec) 和 [to-tickets](https://aihero.dev/skills-to-tickets) 生成 Spec 轴线用来对照的文档，所以含糊的 spec 会让那条轴线也含糊。
- [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 是针对整个代码库的对应物，因为这个 skill 只看一份 diff。

[ask-matt](https://aihero.dev/skills-ask-matt) 在你拿不准当前情况该用哪个 skill 时，为你路由整个 skill 集合。
