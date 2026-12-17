## 它做什么

`to-spec` 把你刚刚结束的对话变成一份 **[spec](https://www.aihero.dev/ai-coding-dictionary/spec)**，并把它作为单个 issue 发布到你的 issue tracker。

它不会访谈你。当你使用它时，决定已经做完了。所以它综合已知的内容（来自对话串、代码库、你的 `GLOSSARY.md` 和 ADR），不再开启新一轮提问。spec 记录你已经做出的决定。它不是做出新决定的地方。

## 何时使用

你通过输入 `/to-spec` 来调用它；[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自行使用它。

当构建的规模超出一个 agent [session](https://www.aihero.dev/ai-coding-dictionary/session) 能承担的范围，必须分给多个 session 时使用。触发条件就只有这一条：

| 你的位置 | 该运行什么 |
| --- | --- |
| 你还什么都没决定 | 先用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |
| 已决定，而且工作能放进一个 [上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window) | [implement](https://aihero.dev/skills-implement)：跳过 spec |
| 已决定，而且工作跨多个 session | `/to-spec`，然后 [to-tickets](https://aihero.dev/skills-to-tickets) |
| 一份 [wayfinder](https://aihero.dev/skills-wayfinder) 地图已经清完 | `/to-spec #<map_issue>` |

## 前置条件

`to-spec` 把 spec 作为 issue 发布，所以必须先由 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 为这个 repo 配置好 tracker 和 triage 标签词汇。两种 tracker 都行：像 GitHub 这样的真实 tracker，或 `.scratch/` 下的本地 markdown 文件，后者无需额外设置就能用。

## spec 是一份决策记录

spec 之所以存在，是因为上下文窗口会结束。你在 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 过程中定下了许多事：解决方案的形状、经过论证的取舍，以及你有意拒绝的东西。所有这些都留在一个你即将清空的对话里。spec 把它保存下来。

所以 spec 不做任何验证或决定。它用你自己项目的词汇记录你已决定的事，让一个全新的 session 能接起这份工作，而不用你再解释一遍。如果 spec 写了你从没说过的话，那就是一处缺陷。

## 先定 seam，后写正文

在写任何东西之前，`to-spec` 会勾画出这个 feature 将在哪些 **seam** 上接受测试，并和你确认它们。它更愿意用已有的 seam，而不是新的，并选它能选到的最高层 seam。一次变更的理想 seam 数量是一个。

其他 skill 之后会用到这些商定的 seam。[tdd](https://aihero.dev/skills-tdd) 只在你事先商定的 seam 上工作。[code-review](https://aihero.dev/skills-code-review) 拿 diff 对照 spec 审查，所以一个没人商定过的 seam 会作为审查发现冒出来。这两条关联都经过这份文档。这就是为什么你要在这里认真对待 seam 的对话，别把它留到实现阶段。

## 常见问题

**`/to-prd` 去哪了？**
它就是这个 skill，在 v1.1 里改了名。“Spec”现在是通篇唯一使用的术语，旧的 `to-prd` slug 已经不能用了，所以要用新名字重新安装。旧词汇由 *spec* 和 *tickets* 这一对词取代。spec 是目的地以及把它定下来的那些决定。[tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) 是通往那里的步骤。如果你改变方向，删掉未完成的 ticket，保留 spec。

**为什么 spec 会拿到 `ready-for-agent` 标签？我不想让 agent 照着它来实现。**
这个标签的意思是“无需进一步 triage”：文档已经完整到足以让 agent 拿来工作。它标记的是一份输入，不是一张工单。但轮询 `ready-for-agent` 的 [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) agent 看不出这个区别。它们会试图在一次运行里构建整份 spec，而不是去领取那些 ticket 切片。这是关于这个 skill 报告最多的问题。在它改变之前，在你的 AFK agent 的 prompt 里明确排除父 spec，或者在 `/to-tickets` 跑完之后去掉这个标签。

**为什么不直接从 grilling 到 `/to-tickets`，跳过 spec？**
通常确实该这样。只有在跨多个 session 的工作里，spec 才值得这一步骤。它的价值在于 ticket 是一次性的，而 spec 不是。每个 ticket 的体量适合一个全新的上下文窗口，用完就被删除或关闭，而 spec 留了下来，作为记录它们背后推理过程的唯一地方。在单 session 的变更上，这什么也给你不了，你还要多付一个综合步骤的代价，[模型](https://www.aihero.dev/ai-coding-dictionary/model)可能在那个步骤里跑偏。从 grilling 直接到 `/implement`。

**我刚做完一张 wayfinder 地图。我该喂给它什么？**
给它主地图 issue，也就是 `/to-spec #<map_issue>`，而不是一个个决策任务。[wayfinder](https://aihero.dev/skills-wayfinder) 产出的是散布在一张地图上的决定，不是交付物。`to-spec` 把它们收拢成一份可以据此构建的文档。如果你直接把地图送进 `/implement`，你就丢了这一步。

**spec 是给我审阅的，还是只给 agent 的？**
主要是给 agent 的，读起来也是这样：完整、密集、全是引用。读一读 seam 和 out-of-scope 部分。在这两个地方，错误的决定现在发现代价最小，以后再发现代价最大。确实有人抱怨要读整份东西，而且没有摘要模式。但如果 spec 让你感到意外，那是 grilling 做得太浅，不是 spec 太长。

**ticket 开始之后，我要让 spec 固定不动，还是让 agent 改写它？**
没有任何东西让它保持同步。实际上，它是你当时所知内容的快照，第一次实现教会你一些东西时，它就过时了。工作发布之后，把它当作一次性的。你的 `GLOSSARY.md` 和 ADR 才是旨在长久的文件。如果你在实现过程中学到了该长久保留的东西，把它放到那里，而不是放进一份被改写过的 spec。

**我的工作是重构或模块边界，不是一个 feature。模板适合吗？**
不太适合，这是一个已知的局限。模板高度依赖 user story，而 user story 不适合架构工作。你最终会围绕那些真正关乎接口和不变量的决定，写出没人要求的 user story。改用 implementation-decisions 和 testing-decisions 两节。把长久的架构决定通过 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 记录为 ADR，而不是写进 spec。

**它会检查 tracker 里的相关工作，或者引用它正在遵守的 ADR 吗？**
两个都不会。它会阅读并遵守它触及区域的 ADR，但不会链接它们。它在写之前也不会在 tracker 里搜索重叠的 issue，所以 spec 可能会重复别人已经登记的工作，而且没有任何提醒。如果这个区域很热闹，先自己搜一遍 tracker。

**`/to-tickets` 读不了我的 spec：它总是被截断。**
tracker 的 issue 可能无法完整返回一份很大的 spec，而且也没有本地副本可用。解决办法是：在 `/to-spec` 和 `/to-tickets` 之间不要[清空](https://www.aihero.dev/ai-coding-dictionary/clearing)或[压缩](https://www.aihero.dev/ai-coding-dictionary/compaction)。在同一个窗口里运行它们，`/to-tickets` 就不必再获取一次 spec。

## 它正常工作的标志

- 它直接开始写，而不是再问你新一轮问题。
- 它在写之前先给你看 seam，并尽量少提议。
- 它使用你项目自己的名词，而不是通用的产品管理套话。
- 你记得自己做过其中的每一个决定。它没有为了填满某一节而编造任何东西。
- out-of-scope 部分列的是真实的东西。你拒绝过的那些，通常是页面上最有用的几行。

## 它在整体中的位置

`to-spec` 是主构建链中的一步，但只属于其中跨多个 session 的那条分支：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

上游，[grill-with-docs](https://aihero.dev/skills-grill-with-docs) 做出那些这个 skill 只负责记录的决定；一张完成的 [wayfinder](https://aihero.dev/skills-wayfinder) 地图在这里接入链条。下游，[to-tickets](https://aihero.dev/skills-to-tickets) 把 spec 切成 tracer-bullet 的 ticket，供 [implement](https://aihero.dev/skills-implement) 构建。当你不确定哪个 skill 或流程合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
