## 它做什么

`handoff` 把你所在的对话压缩成一份 **handoff 文档**：一个 markdown 文件，写到操作系统的临时目录里，而不是写进工作区，一个全新的 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 读了就能接着把这项工作做下去。

它给你的是 **可携带性**，不是压缩，所以这个 skill 比听起来要窄。只有当工作必须*转移*时，你才需要一个文件：去一个新的 [harness](https://www.aihero.dev/ai-coding-dictionary/harness)、一个新的目录、一位同事那里，或者一个你想分叉出去的支线任务。如果没有东西在转移，你就不需要 handoff。留在 [session](https://www.aihero.dev/ai-coding-dictionary/session) 里、`/clear`、一个 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) 和 `/compact` 覆盖了普通的阶段结束场景，而且 `/compact` 覆盖它比这个 skill 更常见。

## 何时使用

你输入 `/handoff` 来调用它；agent 不会自己主动用它。传一句关于下一个 session 是做什么的备注，skill 就会为这个用途写文档。

触发器有四个，而且只有四个：

| 情况 | 为什么需要文件 |
| --- | --- |
| 换 harness（Claude → Codex） | 新 harness 看不到旧的 [context](https://www.aihero.dev/ai-coding-dictionary/context) |
| 搬到一个不同的目录或 repo | 原型目录是最常见的情况 |
| 把工作发给一位同事 | 对方需要一个能读的东西 |
| 在阶段中途分叉出一个支线任务 | 你继续工作；另一个 agent 接手这个分支 |

除此之外的任何情况（同一个 harness、同一个目录，[grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 做完了要进入实现），都用 `/compact`。[ask-matt](https://aihero.dev/skills-ask-matt) 有阶段边界处全部五个选项的有序决策树。

## 分支是人们会跳过的用法

这个 skill 的描述读起来像 session 恢复：写一份摘要，在这里结束，在那边继续。这样读，它就像是一个更差的 `/compact`，于是人们就跳过它。值得知道的是 fork 的场景。你**留在自己的 session 里**，把累积上下文的副本交给另一个并行工作的 agent。

经过 [prototype](https://aihero.dev/skills-prototype) 绕的这一圈用的就是这个。你正深处一场设计对话，碰到一个只有真的运行代码才能解决的问题，又不想把辛苦搭起来的线程花在找答案上。handoff 到一个原型 session，拿到答案，再把答案交回来，并在原来的线程里引用它。工作来回跨越两次，你原来的对话保持活着，你不用重新解释任何东西。

阶段边界处五个选项里有三个各自保留不同的东西：`/compact` 保留你的意图，`/clear` 什么都不保留，`/handoff` 保留工作能够移动的能力。

## 什么会带过去，什么不会

文档带着仍在进行的线程（在进行什么、为什么、下一步是什么），外加一个 **suggested skills** 部分，点名下一个 agent 该用什么。skill 在写文件前会先对机密信息做脱敏。

它有意不携带任何已经写下来的东西。文档通过路径或 URL 引用 spec、计划、ADR、issue、commit 和 diff，从不复制它们。这让文件保持小，也让已定的细节留在一个地方，而不是两份会互相漂移的副本。

## 常见问题

**handoff 还是 compact？**
`/compact`，除非有东西要转移。留在同一个任务上属于 compact，不是 handoff。当 harness 和目录不变、你还需要留在循环里时，阶段边界的决策树大多数时候都终止于 `/compact`。`/handoff` 并不会总结得更好。它的优势在于结果是一个文件，你可以把它带到 `/compact` 到不了的地方。

**那么 compact、clear 和 handoff 到底有什么区别？**
每个选项保留的东西都不同。`/compact` 压缩这份上下文并在一个新窗口里继续，所以你的意图得以保留。`/clear` 清空窗口，从零开始。当你身后的一切都可以丢掉时，这是正确的做法；如果不能丢，你无法撤销。`/handoff` 写一个可携带的文件，所以工作能挺过搬到别处的过程。三者都把一个 **[一手来源](https://www.aihero.dev/ai-coding-dictionary/primary-source)**（按原样发生的对话）变成一个 **[二手来源](https://www.aihero.dev/ai-coding-dictionary/secondary-source)**（它的摘要）。继续是唯一一个不这么做的选项，所以你先把它排除。

**我的 handoff 文件去哪儿了？**
它会去临时目录，这是关于这个 skill 被报告最多的问题。这个 skill 用 `$TMPDIR` 来解析它，否则用 `/tmp`（Windows 上是 `%TEMP%`），不过这些路径都很长。走之前把路径要回来并记下它。放临时目录是有意为之，因为 handoff 是一份在途的文档，不是你要维护的产物。临时目录也不持久，下一个问题会解释。

**我的 handoff 在两次 session 之间消失了。**
有些环境会在 session 之间清空临时目录（报告出来的例子是 Codex），重启还会清空 `/private/tmp`。如果下一个 session 不是在一小时内开始，或者要在另一个 harness 下开始，那就在文件一写出来时，自己把它复制到某个持久的地方。文档*指向*的任何东西同样适用：如果一份分派引用了临时目录里的其他文件，下一个 agent 就跟不上。

**我到底要怎么把它交给下一个 agent？**
打开新的 session，把路径指给它：读这个文件，然后继续。要指向文件，而不是把摘要粘贴进一条 shell 命令。当你把含有反引号或 `$(...)` 的摘要插值进 `claude "<summary>"` 时，shell 会把它弄坏。通常的结果是静默截断而不是报错，所以新 agent 拿到的是一份不完整的简报，而且没有任何东西告诉你。

**这和 `/branch`、`--fork-session`，或者内置的 `/handoff` 是同一个东西吗？**
两者相似，但不完全相同。`/branch` 在这里不是已发布的 skill；`/handoff` 是正式名称。fork 继承一份完全相同的上下文副本；这个 skill 产出的是一份*有针对性*的压缩，针对一个明确说出的下一项任务，装在一个文件里。在 fork 能胜任的地方（同一台机器、同一个 harness、同一个目录），fork 更省事。当目的地是 fork 去不了的地方时，文件是更好的选择。

**什么时候某样东西该放进 `CLAUDE.md` 而不是这里？**
问一问它下个月是否还成立。`CLAUDE.md` 是关于这个项目的常驻上下文，不管相不相关，每个 session 都会加载它。handoff 讲的是某一件正在进行的工作，那件工作一落地它就没用了。如果你总在重复解释同一个事实，它属于 `CLAUDE.md`。一个做到一半的任务属于 handoff。

**它记下了做什么，却没记下为什么。**
这是合理的批评，而且人们经常提。有两件事有帮助。把参数传进去（告诉它下一个 session 是做什么的），这样 skill 会保留与*那个*目的相关的推理，而不是把它压平。还要留神这次 session 里从未验证过的自信说法，比如「X 没做」或「Y 完成了」。文档是有日期的，也会告诉下一个 agent 行动前检查分支、PR 和 issue，但一个被写成事实的信念仍可能成为之后一切的虚假前提。在把它交出去之前先读一读文档，把凡是只是你假设的东西降级。

**为什么它是 skill，而不是一个 slash command？**
两种都行；它们适合不同的情况。作为 skill，它和这里其他东西走同一条安装路径发布和更新，这让它可分享。阻止 agent 自行触发它的，是它的 frontmatter，而不是机制。

## 它正常工作的标志

- 文档只占对话的一小部分，而且 spec、issue 和 diff 以路径和 URL 的形式出现在里面，而不是复制过来的文本。
- 你可以在没有打开原 session 的情况下冷读它，就知道下一步做什么。
- 新的 agent 会直接开始干活，而不是要求你重新解释背景。
- 在 fork 的情况下，你回来时原来的 session 没有变化。
- 建议使用的 skills 部分点名了你自己也会去用的那个 skill。
- 里面没有任何密钥、token 或密码。

## 它在整体中的位置

`handoff` 是一个 **随时可用的独立 skill**。它在 session 之间工作，而不是在构建链内部。它是一个窄的 skill，在阶段边界处，你会用它比另外四个选项更少。它最近的邻居是 [prototype](https://aihero.dev/skills-prototype)，因为原型活在自己的目录里，而出去再回来的那个往返正是这个 skill 的用武之地。当你在边界处，拿不准该继续、clear、handoff、delegate 还是 compact 时，[ask-matt](https://aihero.dev/skills-ask-matt) 有给这五个选项排好序的决策树，也会把你带到这套集合的其余部分。
