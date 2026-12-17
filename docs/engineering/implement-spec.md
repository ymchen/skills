## 它做什么

`implement-spec` 接收一份 [spec](https://www.aihero.dev/ai-coding-dictionary/spec) 及其 [任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)，在一次运行中把整件事落地。负责编排的 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 把每个 ticket 交给一个在自己的 git worktree 中工作的 implementer [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent)，把每条完成的分支合并进同一条 **集成分支**，对结果运行 [code-review](https://aihero.dev/skills-code-review)，并把这些任务解决掉。

它把 ticket 读成一张**任务图**，而不是一份列表。前置依赖决定什么可以开始，所以任何时刻都有一个由前置任务已全部落地的 ticket 组成的**可开始任务集合（frontier）**，其中的每个 ticket 同时运行。这正是它与逐个处理 ticket 的区别。决定节奏的是图的形状，而不是 tracker 上 ticket 的顺序。

## 何时使用

你通过输入 `/implement-spec` 来调用它，agent 不会自行使用它。

| 你的情况 | 使用 |
| --- | --- |
| 一份已拆成带前置依赖的 ticket、你想在一次运行里落地的 spec | `/implement-spec` |
| 一次做一个 ticket，在你自己的[上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window)里，ticket 之间进行[清空](https://www.aihero.dev/ai-coding-dictionary/clearing) | [implement](https://aihero.dev/skills-implement) |
| 还没拆成 ticket 的 spec | 先用 [to-tickets](https://aihero.dev/skills-to-tickets) |
| 没有真正图形结构的小工作 | 直接 [implement](https://aihero.dev/skills-implement) |

## 前置条件

- **一个 issue tracker。** 这个 skill 从 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 配置好的 issue tracker 上读取 ticket，也在那里解决 ticket。如果还没有配置过，它会停下来，让你先运行那个 skill，而不是靠猜。
- **带前置依赖的 ticket**，即 [to-tickets](https://aihero.dev/skills-to-tickets) 所写的那种。没有这些边，图就是平的，所有 ticket 都会同时开始。
- **一个能在后台运行 subagent，并给每个 subagent 一个 git worktree 的 [harness](https://www.aihero.dev/ai-coding-dictionary/harness)。** 这个 skill 的存在就是为了同时运行 ticket，所以在一次只运行一个 subagent 的 harness 上，它只是一个更慢的 `implement`。

## 集成分支

所有东西都落到同一条分支上。每个 implementer：

1. 开始前确认自己的 worktree 基于集成分支，
2. 用 [tdd](https://aihero.dev/skills-tdd) 构建自己的 ticket，一个切片一个切片地做 red-green，
3. 在报告完成前把集成分支的最新提交合并进自己的分支，这样把它落地就是一次 fast-forward。

要不要有 pull request，完全由 tracker 决定。如果你的 tracker 通过 PR 关闭工作，或者你要求开一个，skill 会在第一次合并之后打开一个 draft PR。结束时，它会重写 PR 正文，把 code review 的报告评论到 PR 上，并把它标记为 ready。否则，这次运行就停在集成分支上，每个 ticket 都按你的 tracker 关闭工作的方式解决完毕；对本地 markdown tracker 来说，这可以完全离线地工作。

implementer 通过 [context pointer](https://www.aihero.dev/ai-coding-dictionary/context-pointer)（spec、ticket、共享的探索笔记、早先的 commit）与编排者交流，而不是粘贴摘要。这让每个 subagent 的 prompt 保持简短，也在编排者的窗口里为图留出空间。

## 常见问题

**这和我自己对每个 ticket 运行 `/implement` 有什么不同？**

这正是这个 skill 存在要回答的问题。在它发布之前，人们不断自己造版本，一位用户这样描述需求：他们想要“由 subagent 来实现这些 ticket”，而不是“当一份 spec 可能包含 5 个以上 ticket 时，要逐个创建新 session 再让它们一个个实现 ticket”。用 `implement` 时你是调度员：每个 ticket 一个 [session](https://www.aihero.dev/ai-coding-dictionary/session)，中间清空，并且自己记住哪些 ticket 已经解除阻塞。`implement-spec` 把这项工作交给一个负责编排的 session。代价是你不再随着每个 ticket 落地就阅读它的工作，而是在最后审查集成分支。要开始一次运行，先清空上下文，再输入 `/implement-spec` 并指向那份 spec（一个 issue 编号或一个文件路径）。对于没有真正图形结构的小改动，跳过它，直接用 `implement`。

**它需要 GitHub 吗？我想让它停在分支就结束。**

不需要了。一位喜欢 in-progress 版本的用户恰好抱怨过这一点：“它最后会创建一个 PR，而这需要像 GitHub 这样的在线仓库。我希望它也能离线完成同样的工作，并停在所有工作都已合并的分支上。”现在运行结束在集成分支上。只有配置好的 tracker 通过 PR 关闭工作，或者你明确要求时，才会开 PR，所以在本地 markdown tracker 上，运行结束时每个 ticket 都已解决，工作也已合并在分支上。

**它的 review 和修复循环跑了好几个小时，或者不断“修复”还没构建的 ticket。**

当 `code-review` 在 skill 指定的那一个时点之外的任何地方运行时，这两件事都会发生。它拿代码与整份 spec 对比，所以只有在每个 ticket 都已落地之后才有意义。如果它跑到一半就运行，每个还没构建的 ticket 都会被读成失败。然后 agent 去构建那个 ticket，又触发另一轮 review。最后 skill 会运行一次 `code-review`，并把每条发现发给一个负责修复的 subagent，但它还没说修完之后何时停止。一位用户报告过一个含五个 ticket 的功能，“review 和修复循环花了大约四个小时”。如果你看到第二轮大范围 review 开始，就告诉它针对已修复的发现做聚焦检查然后停下。要预期第一轮 review 会找到真正的问题。这次运行的产出只是一份有待 review 完成的草稿，不是可以单独发布的成品。

**它会像 implement 那样驱动 tdd 吗？**

现在会了，虽然一开始并不会。运行 in-progress 版本的用户注意到“implementer subagent 不继承 /tdd 指令”，所以当他们从一个 ticket 放大到整份 spec 时，red-green 就停摆了。现在每个 implementer 都用 `tdd` 构建自己的 ticket。但仍没有像 `implement` 的 session 里那样，由你交互地确认 seam 的步骤，所以如果你想把 seam 定下来，就在 spec 或 ticket 里写明。

**两个并行运行的 implementer 撞上了同一个文件，或者给同一样东西起了不同的名字。**

worktree 不会消除冲突；它只是把冲突推迟到合并时。根据 ticket 文本写下的一条前置依赖，是对每个 ticket 会碰哪些文件的猜测，而两个处在“代码库不同部分”的 ticket 仍然会共享一份消息目录、一个配置注册表或一个类型。每个 implementer 只看得见自己的 ticket 和共享笔记，永远看不到另一个正在进行的工作，所以一位用户的 web 和 mobile ticket 把同一个字符串分别写成了 `blockedSince` 和 `blockedOn`。当两个 frontier ticket 碰到同一个共享文件时，要么在它们之间加一条前置依赖，让它们一前一后运行，要么让探索笔记固定每个 ticket 新增的精确名称。

**被阻塞的 ticket 永远不会开始，即使它的前置任务已经合并。**

这是 GitHub 上的一个已知问题。tracker 的 blocked-by 计数只有在某个前置任务*关闭*时才会减少，而 ticket 通常在 PR 合并时才关闭，也就是运行结束时。对于起始的图，tracker 是正确的来源，但在运行中途它就是过期的。告诉编排者自己去跟踪哪些 ticket 已经合并进集成分支，并据此计算 frontier。

**它会取代 Sandcastle 或 AFK 脚本吗？**

不会。人们这么问，是因为这些 skills 现在伸进了实现环节：“Sandcastle 还相关吗？你的 skills 现在似乎也能处理实现了。” `implement-spec` 让一个 agent 在一个 harness session 内负责编排，这不需要基础设施，也让你可以观察和指挥。对于真正 [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) 的工作，确定性的循环（[Sandcastle](https://github.com/mattpocock/sandcastle)、shell 脚本、CI 作业）更快、更便宜，也更可靠，因为没有 agent 来做编排决策。

**一个 ticket 的关键测试在它的 worktree 里被跳过了，却报告通过。**

worktree 里只有 git 跟踪的内容。读取被 gitignore 的 fixture、本地数据库或凭据的测试，在 worktree 里可能悄悄被跳过。如果一个 ticket 的验证依赖未被跟踪的材料，告诉编排者改在主 checkout 里运行它。

## 它正常工作的标志

- 只要图允许，就有多个 implementer 同时运行，而不是一个接一个。
- 一个 ticket 在它的最后一个前置任务落到集成分支时就立刻开始，而不是等整次运行结束。
- 每个 ticket 的 trace 都显示 `tdd` 在运行，并且在写代码之前先有一个失败的测试。
- 合并进集成分支都是 fast-forward，而不是解决冲突。
- 运行结束在一条分支上，每个 ticket 都已解决，并且只有在你的 tracker 想开 PR 时才开 PR。

## 它在整体中的位置

`implement-spec` 是主链上的构建步骤，是逐个 ticket 运行 [implement](https://aihero.dev/skills-implement) 的并行替代方案：

```txt
grill-with-docs → to-spec → to-tickets → implement-spec → retro
```

它的邻居是 [to-tickets](https://aihero.dev/skills-to-tickets)，它声明了 `implement-spec` 当作任务图读取的前置依赖；还有 [code-review](https://aihero.dev/skills-code-review)，它在收尾前在集成分支上运行。当你拿不准自己处在哪个流程时，[ask-matt](https://aihero.dev/skills-ask-matt) 是整个 skill 集合的路由器。
