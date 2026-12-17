## 它做什么

`implement` 构建已经定好的工作。你把它指向一份 [任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)、一份 [规格](https://www.aihero.dev/ai-coding-dictionary/spec)，或者刚在对话里商定的计划，它就会写出代码，在 seam 上驱动 [tdd](https://aihero.dev/skills-tdd)，边走边做类型检查，最后运行 [code-review](https://aihero.dev/skills-code-review)，并提交到当前分支。

它绝不重新打开计划。没有访谈，没有澄清轮，也不会提出另一种做法。上游定下来的一切就是输入，而这个 skill 的全部工作就是把它变成一次提交。这就是它与对着一个全新的 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 打一句「build this」的区别：后者常常一边构建一边重新设计这项工作。

## 何时使用

你自己输入 `/implement` 来调用它，agent 不会自己主动用它。它自带 `disable-model-invocation: true`，所以其他 skill 也无法调用它。只要 [ask-matt](https://aihero.dev/skills-ask-matt) 或 [to-tickets](https://aihero.dev/skills-to-tickets) 说「然后每个 ticket 跑一遍 `/implement`」，那都是对你说的指令，不是 agent 会主动去做的事。

工作目前放在哪里，决定了这是否是合适的 skill：

| 工作现在处于… | 该用 |
| --- | --- |
| issue tracker 上的一个 ticket | `/implement #42`，每个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 一个 ticket，在 ticket 之间[清理](https://www.aihero.dev/ai-coding-dictionary/clearing)上下文 |
| 一份还没拆分的 spec，而且构建跨多个 session | 先 [to-tickets](https://aihero.dev/skills-to-tickets)，再按 ticket 跑 `/implement` |
| 一份 spec，而且构建规模很小 | 直接对这份 spec 跑 `/implement` |
| 只在刚结束的对话里，而且它仍然很小 | 就在同一个窗口里跑 `/implement` |
| 还没有写到任何地方 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，如果没有代码库就用 [grill-me](https://aihero.dev/skills-grill-me) |
| 一个你想要测试先行的具体行为，而且没有 spec | 直接用 [tdd](https://aihero.dev/skills-tdd) |
| 已经构建好了，你想检查一下 | 直接用 [code-review](https://aihero.dev/skills-code-review) |

同一个 session 的情况值得单独提出来，因为 skill 自己的第一行没有涵盖它。`SKILL.md` 写的是「the spec or tickets」，这会促使 [模型](https://www.aihero.dev/ai-coding-dictionary/model) 去找一个并不存在的文件。如果计划只存在于这次对话里，调用时就要说明这一点。

## 前置条件

`implement` 会提交到你当前所在的分支。它不会创建分支，也不会询问。开始前，先确认你正处在希望这些工作落在其上的分支。

如果这些 ticket 来自 [to-tickets](https://aihero.dev/skills-to-tickets)，它们所在的 issue tracker 是由 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 配置的。`code-review` 在收尾时会读取同一份配置，找到最初的 spec。

## 一次运行做什么

一次运行有五个步骤，按顺序：

1. 读取 ticket 及其 spec（如果有），并确定 seam。
2. 在事先商定的 seam 上驱动 [tdd](https://aihero.dev/skills-tdd)，一次一个 red-green 切片。
3. 经常做类型检查，边做边跑单个测试文件。
4. 最后完整跑一次测试套件。
5. 运行 [code-review](https://aihero.dev/skills-code-review)，然后提交到当前分支。

一次运行覆盖一个 ticket。[to-tickets](https://aihero.dev/skills-to-tickets) 产出的 ticket 是 tracer-bullet 垂直切片，大小正好装进一个全新的 [上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window)，所以预期的节奏是：清空上下文，实现一个 ticket，提交，再清空。每次运行只需要自己的 ticket 和 spec，所以你可以丢掉上一个 ticket 的上下文。

## 事先商定的 seam

这个 skill 的核心思想是 **seam**：一个公共边界，你在不深入内部的情况下就能观察行为。测试就位于 seam 上。如果在任何代码存在之前就商定了 seam，测试就能持久，你可以在下面重写实现而不改动它们。

「事先商定」这部分很重要，也是这个 skill 最薄弱的地方。`implement` 内部没有任何东西会去商定 seam。负责发问的是 `tdd` 这个 skill，它拒绝在未经确认的 seam 上写测试。所以在实践中，商定要么发生在上游的 spec 里，要么发生在这次运行的第一次交流中。如果哪里都没有发生，这次运行就变成「只管写代码」，而且没有任何东西提醒你。在 spec 里写明 seam 正是阻止这种情况的办法。

## 常见问题

**它跑完了，但我的 ticket 还开着，验收标准也还没勾。**

正确，也在预期之中。`implement` 没有完成步骤。它在提交处结束，从不碰那个工作项。GitHub Issues 和本地 markdown tracker 都是如此，所以这不是 tracker 集成的问题。它也不会处理 `code-review` 产出的发现，不会去勾原始 issue 上的 `- [ ]` 复选框。ticket 要你自己关，验收标准要你自己核对。这一点在依赖链上最重要，因为 `to-tickets` 把可开始任务集合（frontier）定义为所有阻塞项都已关闭的 ticket。如果没有任何 ticket 被关闭，就永远不会有 ticket 看起来被解除阻塞。

**我可以一次指向我所有的 ticket，或者并行跑好几个吗？**

用 `/implement` 不行：一次调用，一个 ticket。要在一次运行里处理一整份 spec，请用 [implement-spec](https://aihero.dev/skills-implement-spec)，它把可开始任务集合（frontier）上的每个 ticket 交给自己 worktree 里的一个 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent)，然后把结果合并到一个集成分支。在同一个 checkout 里并排跑多个 `/implement` 会话，比不支持还糟。一份现场报告描述了一个下午之内跨三个 issue 的情形：一个会话里的 `git commit --amend` 落到了另一个会话的提交上，一个 stash 从 `refs/stash` 里消失，还有提交落到了错误的分支上。这些会话共享同一个工作目录、同一个 index 和同一个 HEAD。用户用 git worktree 来绕过，但 `refs/stash` 也是跨 worktree 共享的，所以单靠 worktree 解决不了 stash 那种情况。

**它可以开 pull request 而不是提交吗？**

没有内置。它会直接提交到当前分支。有些人觉得这太急了，因为代码在他们能验证它是否可用之前就落地了。没有配置开关，也没有 PR 模式。人们在调用时覆盖它（「commit to a branch and open a PR」），或者改自己本地那份 skill。当 agent 真的去写 PR 时，[pr](https://aihero.dev/skills-pr) 会组织它的正文。

**我可以把评审从这次运行里去掉吗？**

可以。有些人不想把它放在那里，因为让 agent 评审它自己刚写的代码，会偏向自己的方案。在一个全新的 session 里针对一个固定点运行 [code-review](https://aihero.dev/skills-code-review) 是可行的替代方案。同样的偏见也是那个 skill 把它的两条轴放在各自独立的 subagent 里跑的原因。

**一个 ticket 烧掉了 150k tokens。是我用错了吗？**

大概不是。更可能是这个 ticket 太大了。一次运行要做代码库探索、每个 seam 一轮 red-green 循环、一整套测试，再加一次评审，所以一个不简单的 ticket 超过 100k [tokens](https://www.aihero.dev/ai-coding-dictionary/token) 很正常，而不是哪里坏了的信号。修复要往上游做。在 [to-tickets](https://aihero.dev/skills-to-tickets) 里把 ticket 的大小调合适，让每个 ticket 都装进一个全新的窗口。如果单个 ticket 总是超标，就把它拆开，而不是提高 [effort](https://www.aihero.dev/ai-coding-dictionary/effort) 等级。

**在一个全新 session 里跑 `/implement #2`，干的却是完全不相干的事。**

agent 把 `#2` 解析成了上下文里另一个编号列表（比如一个 todo 文件或清单）的条目，而不是配置好的 issue tracker。`implement` 现在会从 issue tracker 获取传入的引用（以及它的 spec，如果有），在开始前先说出 ticket 的标题，并在引用有歧义时发问。核对那个标题是不是你想要的 ticket；传入 issue URL 或 `owner/repo#2` 就能完全消除歧义。

## 它正常工作的标志

- 会话一开头就读 ticket 或 spec，并复述它将构建什么，而不是问你想要构建什么。
- 你能在 trace 里看到一个真实的 `tdd` Skill 工具调用，而不只是 diff 里冒出来的测试。
- 类型检查和单个测试文件在运行中反复执行，完整测试套件在接近末尾时跑一次。
- 不用你催促，这次运行就到达你当前分支上的一个提交。
- diff 是一个 ticket 分量的改动：一个贯穿每一层的垂直切片，而不是好几个 ticket 被扫在一起。

## 它在整体中的位置

`implement` 是主链的构建步骤：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

它的邻居是 [to-tickets](https://aihero.dev/skills-to-tickets)，它产出 implement 消费的 ticket，并声明决定它们顺序的阻塞边；[tdd](https://aihero.dev/skills-tdd)，由它在每个 seam 上内部驱动；以及 [code-review](https://aihero.dev/skills-code-review)，由它在提交前运行。它位于规划类 skill 的下游，并且信任它们。它不会重新校验交到手里的东西的形状，所以一份结构糟糕的 map 或者一个水平分层的 ticket，会照写出来的样子被构建。

这种信任正是 [wayfinder](https://aihero.dev/skills-wayfinder) 在 [to-spec](https://aihero.dev/skills-to-spec) 处并入这条链、而不是把它的 map 直接接到 `implement` 的原因。只有当这项工作最后证明很小时，才从一份 map 直接走到 `implement`。

[ask-matt](https://aihero.dev/skills-ask-matt) 是覆盖整套 skill 的路由器，当你拿不准自己处在哪条流程里时用它。
