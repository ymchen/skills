> **已归档。** 这个 skill 已在 v1.3.0 从插件中移除，不再维护。没有任何东西取代它：agent 处理 merge 或 rebase 冲突时不再有专门的 skill。本页保留作参考。

## 它做什么

`resolving-merge-conflicts` 逐个 hunk 处理进行中的 git merge 或 rebase，然后运行项目自己的检查，并用一次提交结束这次操作。

它拒绝把冲突当作文本问题。在动某个 hunk 之前，它会把每一方都追溯到它的**[primary source](https://www.aihero.dev/ai-coding-dictionary/primary-source)**（提交信息、PR、原始 issue），所以它是在两个意图之间做选择，而不是在两块文本之间做选择；只要两者能兼容，它就把两边都保留。如果不兼容，它选择与这次 merge 声明的目标一致的一方，并说明其中的取舍。它不会编造新行为来掩盖冲突，也从不使用 `--abort`。它总是把 merge 带到一个已经提交的终点。

## 何时使用

输入 `/resolving-merge-conflicts`；任务合适时，[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 也会自动使用它。

当 git 已经因为自己解决不了的冲突而停下来时，就用它。它的范围仅限摆在你面前的这场冲突，不涉及它两侧的任何其他事：

| 你的处境 | Skill |
| --- | --- |
| merge 或 rebase 进行到一半，工作树里有冲突标记 | 就是这一个 |
| merge 已经结束，现在有东西莫名其妙地出毛病，你看不出原因 | [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs) |
| 在规划如何切分工作，让分支少碰撞 | 都不是：见下面的并行工作问题 |

## 以 primary source 为准，而不是 `ours` 和 `theirs`

这个 skill 的存在，就是为了防止靠标志位来解决冲突：`--ours`、`--theirs`，或者随手删掉看起来不那么重要的那一块，好让冲突标记消失、构建能编译。这样的解决方式在语法上可能无懈可击，却仍然会悄悄丢掉某个人刻意做出的改动。

没读过的意图，你无法保留。所以工作从历史（commit、PR、[tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)）开始，然后才转向 diff。检查这一步也是出于同样的原因。这个 skill 会找到仓库自己的 [automated checks](https://www.aihero.dev/ai-coding-dictionary/automated-check)，并在提交之前运行它们，因为 merge 是 git 里最容易产出那种同时满足两个分支、却两边的测试都通不过的代码的地方。

## 常见问题

**Claude Code 自己解决冲突已经相当好了。为什么还需要一个 skill？**

它的额外价值在「找到 primary source」和「跑反馈回路」这两步，否则每次都得你手动提示。不提示的话，agent 通常只凭 diff 就会给出一个看似合理的解决，然后到此为止。这个 skill 的价值，就在于它不允许 agent 跳过这两步：读清每一方为什么存在，以及之后运行检查。相比一个好的 [model](https://www.aihero.dev/ai-coding-dictionary/model)，这是很小的增益，而且本来就是这么设计的。至少有一位读者预言，随着模型变好，这整个 skill 会变成一个空操作。

**我该不该一开始就不让并行的 agent 碰同一批文件，从源头避免冲突？**

大体上不该。在并行任务之间划分文件，代价大于收益，因为 agent 处理 merge 冲突已经足够好，这个取舍没有看起来那么难受。值得保留的一条纪律是：先做大的重构。一次大规模重命名如果等到十个分支从它分出去之后才落地，那才是怎么都省不下代价的情况。

一条来自并行 worktree 的用户报告的提醒：当同级的 [sessions](https://www.aihero.dev/ai-coding-dictionary/session) 各自在自己的树里构建一个 ticket 时，合回来最好由写下这个改动的那个 session 来做，因为它已经知道意图。如果最后让一个 agent 来解决所有人的冲突，它就会丢掉 [context](https://www.aihero.dev/ai-coding-dictionary/context)，而本 skill 的第 2 步就得把它重建出来。

**为什么从不 `--abort`？**

abort 会丢掉已经做过的解决工作，下一次你再试时，同一个冲突又原封不动地回到你面前。这个 skill 是为「merge 终究要发生」的情况写的。如果你已经决定它不该发生，那个决定要在调用之前做，而不是循环里的一个分支。

## 它正常工作的标志

- agent 在解决冲突时会引用 commit message、PR 或 issue，而不只是 diff hunk。
- 每个 hunk 最终要么带着双方的行为，要么有一条明确的说明，写明丢了什么、为什么丢。
- 结果里不会出现任何两边分支都没有的东西。
- agent 找到了 typecheck、测试和 format，并在提交*之前*就把它们跑绿，而不是等你发现哪里坏了才跑。
- 你结束时面对的是一棵干净的树、一次完成的操作，包括多 commit 的 rebase 中剩余的每一次提交。

## 它在整体中的位置

一个随时可用的独立 skill，不依赖其他任何 skill：git 卡住时开始，树干净且已提交时结束。它唯一真正的邻居是 [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)，在 merge 干净解决、但合并后的代码行为异常时接手：那是诊断问题，不是冲突问题。它在主要的 idea-to-ship 流程之外，所以 [ask-matt](https://aihero.dev/skills-ask-matt) 这张地图告诉你它前后该用什么。
