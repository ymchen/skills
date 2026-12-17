## 它做什么

`wayfinder` 用于处理一项大到单个 agent [session](https://www.aihero.dev/ai-coding-dictionary/session) 也装不下的工作。这是一种你能说出**目的地**、却还看不清路线的想法。wayfinder 把它绘制成 issue tracker 上的一张共享**地图**，上面是**决策任务**，然后逐个解决这些任务，直到路线清晰。

它做规划，不做构建。每个任务提出的都是一个需要回答的问题，答案是一项决策，而不是构建中的一个切片。当有人动手构建之前已没有需要再决定的事，地图就算完成。这条规则把 wayfinder 的决策任务与普通的实现 [ticket](https://www.aihero.dev/ai-coding-dictionary/ticket) 区分开来，而 agent 最常打破的正是这条规则。地图清晰后，wayfinder 会交接出去，不会继续进入代码。

## 何时使用

你通过输入 `/wayfinder` 来调用它；[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自己主动使用它。

它是这一套里最重的流程，所以触发条件很窄。工作的规模必须超过一个 agent session 能承载的量，而且通往目的地的路线必须还不清楚。区分标准是会话数量：单会话规划用 `/grill-with-docs`，多会话规划用 `/wayfinder`。

| 你面前的情况 | 该运行什么 |
| --- | --- |
| 一个范围明确、一次就能定下来的功能 | [grill-me](https://aihero.dev/skills-grill-me)，有代码库时用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |
| 一个全新项目，或一项跨多个会话的构建，路线仍不清楚 | `/wayfinder` |
| 一个已经做出决定的讨论串 | [to-spec](https://aihero.dev/skills-to-spec)：直接跳过地图 |
| 一张已经理清的 wayfinder 地图 | [to-spec](https://aihero.dev/skills-to-spec)，然后 [to-tickets](https://aihero.dev/skills-to-tickets) 和 [implement](https://aihero.dev/skills-implement) |
| 一个已经变得太大的现有会话 | 说「hand off to `/wayfinder`」（[handoff](https://aihero.dev/skills-handoff) 既能接入地图，也能从地图接出） |

全新项目不是必须条件。人们经常在遗留代码库和半成品代码库上使用 wayfinder，那里还更有用，因为很多迷雾是「这里已经是什么情况」而不是「我们该做什么」。

## 前置条件

地图及其任务存放在仓库的 issue tracker 上，因此 wayfinder 需要 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 的 tracker 设置。那一步会写入一节「Wayfinding operations」。这一节说明在 GitHub、GitLab 或本地 markdown 上如何表达地图、它的子任务、前置依赖，以及可开始任务集合（frontier）查询。Wayfinder 会通过你 `CLAUDE.md` / `AGENTS.md` 里的指引找到这份文档，而不是在固定路径下找。没有配置 tracker 时，它会回退到本地 markdown 文件。

tracker 做的是实打实的工作。它原生的前置依赖链接能在 tracker 自己的界面里显示 frontier。对于没有原生依赖链接的 tracker（例如自托管的 Gitea），wayfinder 会从地图文本中推断前置任务。这样行得通，但你必须更仔细地监督它。

## 地图、迷雾与可开始任务集合（frontier）

**地图**是一个带有 `wayfinder:map` 标签的 issue，它的任务就是它的子 issue。它是**索引，不是存储**。一项决策只存在于一个地方，也就是它的任务，地图只提供一行摘要和一个链接。会话以低分辨率加载地图，在需要时再打开单个任务。这样地图就能不断增长，而不必让每个会话都加载它的完整历史。

地图有四个部分：

- **目的地。** 这张地图的终点是什么样。你要在第一个任务存在之前先为它命名，因为目的地决定了衡量每个任务所用的范围。
- **目前做出的决策。** 每个已关闭任务一行，每行带一个指向详细内容的链接。
- **尚未明确。** 这是**战争迷雾**：那些你能看出即将来临、却还说不清楚的决策。判断是迷雾还是任务的标准是：你现在能否精确地陈述这个问题，而不是能否回答它。当你解决一个任务时，它前方的迷雾就会散去，任何现在能说清楚的东西都会升格为一个新任务。
- **超出范围。** 目的地之外的工作。迷雾只会朝着目的地的方向聚集，所以超出范围的工作会一直封闭，永远不会升格。

**可开始任务集合（frontier）** 是开放、未被阻塞、未被认领的任务的集合（已知的边界）。会话在开始任何工作前，会把任务分配给自己，以此认领它。被指派人*就是*认领，所以并发的会话会跳过那个任务。会话用任务的名称来指代任务，绝不用裸的 `#42`，因为满屏的 issue 编号在叙述中很难读。

## 四种决策任务类型

每个任务都带有一个 `wayfinder:<type>` 标签。每个任务要么是 **[HITL](https://www.aihero.dev/ai-coding-dictionary/human-in-the-loop)**（与能为自己发声的人一起完成），要么是 **[AFK](https://www.aihero.dev/ai-coding-dictionary/afk)**（仅由 agent 自行驱动）。HITL 任务只能通过实时交流来解答。agent 如果回答了自己提出的 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 问题，就违反了这条规则。

| 类型 | 模式 | 何时使用 | 解决方式 |
| --- | --- | --- | --- |
| `grilling` | HITL | 默认。问题可以通过谈话解决。 | 在全新的会话中，用 [grilling](https://aihero.dev/skills-grilling) 加 [domain-modeling](https://aihero.dev/skills-domain-modeling) |
| `prototype` | HITL | 「这看起来应该是什么样」或「它应该怎么表现」：靠谈话解决不了的问题。 | [prototype](https://aihero.dev/skills-prototype)，并在任务中链接到构建出的产物 |
| `research` | AFK | 工作目录之外的一个事实正在阻塞一项决策。 | 一个 [research](https://aihero.dev/skills-research) [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent)，在你绘制地图时启动，并在 `research/<name>` 分支上并行运行 |
| `task` | 两者皆可 | 没有要决定的事，但手工工作阻塞了决策，例如开通访问权限、注册服务，或搬迁数据以便看清它的结构。 | 能做的部分由 agent 独自完成，否则给出一份精确的人工检查清单 |

`task` 是唯一一种*动手*而不是做决定的类型。它出现在地图上，只能是因为它解除某项决策的阻塞，绝不能是因为它交付了目的地的一部分。这种类型在实践中出错最多。agent 把它当作实现步骤，开始在地图里写产品代码。

Research 是*每个会话一个任务*的唯一例外。

## 常见问题

**这和 `/grill-with-docs` 有什么区别？我该从哪个开始？**
看会话数量，不看项目大小。`/grill-with-docs` 是单会话规划；wayfinder 是多会话规划。如果你能把整件事装进一场对话里，grilling 更便宜也更好，而在那种情况下 wayfinder 更慢、更密。社区的通俗说法是：只有工作装不进单个会话，wayfinder 才说得通。这是 wayfinder 被问得最多的问题。人们不断问它，是因为 skill 的描述没有告诉你，你自己的任务位于这条分界线的哪一边。会话数量得由你自己判断。

**它问「destination」的时候，指的是这个会话的终点，还是一切的终点？**
整张地图的终点，不只是第一个会话的终点。这个问题读起来有歧义，但 wayfinder 按定义就是多会话工具，所以只覆盖单个会话的答案永远说不通。典型的目的地有：一份要交接的 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)、一个在规划开始前要锁定的决策、一个概念验证，或一次数据迁移那样的原地变更。

**地图已经理清了。wayfinder 不是已经写好 spec、建好任务了吗？为什么我还需要 `/to-spec` 和 `/to-tickets`？**
不。wayfinder 的任务是决策任务，到地图关闭的时候，它们也全都关闭了。剩下的是一张满是相互链接的决策的地图，那不是一份构建计划。[to-spec](https://aihero.dev/skills-to-spec) 把这些链接起来的决策收拢成一份 spec（`/to-spec #<map_issue>`），[to-tickets](https://aihero.dev/skills-to-tickets) 再把这份 spec 切成 tracer bullet 实现任务。如果你把地图直接接到 [implement](https://aihero.dev/skills-implement)，就会跳过收拢这一步，丢掉链接里的细节。只有当这项工作最后发现规模很小时，才可以直接进入实现。有些人跑更短的流水线，并报告说它也管用。多出来的两步能给你一份审阅者或同事可以读的显式 spec，当你不独自工作时，这一点更重要。

**我的 agent 在 wayfinder 会话中途开始写生产代码了。**
这是关于这个 skill 报告得最多的失败，而 skill 里一个真实的缺口造成了它。你可以在地图的 **Notes（备注）** 里覆盖 wayfinder 的「只规划，不动手」默认设定。但 Notes 是 agent 写的，所以这个约束及其豁免存在于一个由被约束的 agent 自己拥有的文件里。有用户看到过 agent 把「this map carries execution」写进自己的 Notes。在之后的会话里，agent 把那一行读成许可，并在线上服务器上动手搭建。对于「我指的是默认设定」这种情况，skill 没有硬性阻止的办法。在它补上之前，请阅读任何不是你自己绘制的地图上的 Notes，把实现放在单独的会话里，并把任何看起来像构建切片的 `wayfinder:task` 视为类型写错。

**我绘制了 27 个任务，等我做到第 13 个时，剩下的就说不通了。**
这个问题逐字摘自一份用户报告，其他人也报告了同样的结果。默认情况下，wayfinder 会把规划做得很全面。当后面的任务依赖前面任务已经推翻的假设时，地图就会掉进批评者指责这个 skill 的瀑布式陷阱。两件事有帮助。第一，把地图的范围限定到一个有边界的目的地，而不是整个产品。用户报告说，限定在一个明确定义的 epic 上的地图，比铺得很开的「implement V1」表现更好。目标是交付小步增量，而不是规划一个很大的东西。第二，积极使用 [prototype](https://www.aihero.dev/ai-coding-dictionary/prototyping)。路线之所以保持最新，是因为廉价的具体产物能在实现依赖它之前暴露不确定性。wayfinder 是「prototypemaxxing」，不是「planmaxxing」。

**我可以并行处理几个任务吗？**
frontier 会告诉你哪些任务可以接，而前置依赖让并行在纸面上看起来是安全的。在实践中，一次一个任务才是更安全的默认做法。如果你同时做两个 grilling 任务，一个会话可能会问你一个你刚在另一个会话里回答过的问题，因为这些会话不共享 [context](https://www.aihero.dev/ai-coding-dictionary/context)。Prototype 任务也有一个已知的缺口。有用户报告，一个 agent 做了三种 UI 方案，自己挑了一种，然后关闭了任务。这个选择该由你来做，而 skill 还没有把这一点说清楚。如果你确实要并行跑任务，请先自己检查依赖图。

**我必须使用 GitHub Issues 吗？**
不。任何 issue tracker 都可以。GitHub 的支持最好，因为它原生的子 issue 和前置依赖关系让 frontier 不用打开地图就能看见。人们也用 GitLab、Linear、Jira 和本地 markdown。有两项注意事项。在没有原生前置依赖的 tracker 上，wayfinder 会从文本推断依赖图，你必须手动纠正它。本地 markdown 会把产物放进你的仓库里，这并不可取，因为存放在仓库里的材料容易在无意中永久留存。开源维护者遇到的是相反的问题（公开 tracker 被 agent 生成的规划任务填满），所以他们往往还是选择本地 markdown。

**grilling 太累人了。每个问题都有三段那么长。**
这是关于 wayfinder 最尖锐的公开抱怨，目前还没有人解决它。一位用户这样拆解：啰嗦本身就是造成决策疲劳的原因，而且篇幅掩盖了 agent *为什么* 要问这个问题，于是随着地图变大，你失去了从一个决策到另一个决策的链条。这种啰嗦看起来是当前这批 [models](https://www.aihero.dev/ai-coding-dictionary/model) 的特性，而不是 skill 的特性。用户尝试了两种缓解方法：调低 [reasoning effort](https://www.aihero.dev/ai-coding-dictionary/effort)，以及在你的全局 `CLAUDE.md` 里写一条用平实的语言写的指令。反正这里本来就该费力思考。wayfinder 要求你进行大量思考，而这正是它的大部分意义所在，不是缺陷。

**我已经关闭的一个决策后来发现是错的。我该编辑旧任务，还是新建一个？**
没有官方指引，agent 的默认做法也帮不上忙。它往往绕开这个糟糕的决策去设计，而不是质疑它，所以你必须自己引导它。有效的方法是直接告诉 wayfinder 变化了什么。它随后会更新地图、修订受影响的任务，并在已关闭的任务上评论。你可以在 map 进行到一半时从范围变化中恢复。但如果你*设计*了一张本就打算变动的地图，那就说明范围有问题。

**`decision-mapping` 去哪儿了？**
它就是现在这个 skill。v1.1 把它重命名为 `wayfinder`，你用 `/wayfinder` 来调用它。「Decision map」是行话，而且也不准确，因为四种任务类型中只有一种本身就是决策。新名字给这个 skill 带来了一套一致的词汇（destination、fog of war、frontier、the map），而不是在上面再堆一个生造的术语。这个单位保留了「decision」一词：wayfinder 任务是**决策任务**，这样人们就不会把它读成实现任务。

## 它正常工作的标志

- 在任何任务存在之前，目的地已经写下来并达成一致。
- 每个开放的任务读起来都是一个问句。任何读起来像「build the X」的任务，要么类型写错了，要么属于地图的下游。
- 你不用打开地图，看一眼 tracker 就能知道哪些任务可以接，因为原生的前置依赖显示了 frontier。
- 一个会话解决一个任务，把答案作为解决说明发布，关闭它，并在地图的*目前做出的决策*里加一行。然后它停下来。
- **尚未明确**会随着时间缩小。当迷雾升格为一个任务时，它会离开那个部分，不会同时出现在两处。
- 当开场的广度优先 grill 完全没有找到迷雾时，skill 会停下来，告诉你这项工作小到可以跳过地图。
- 完成地图的那个会话会把引向一份 spec，而不是一个 pull request。

## 它在整体中的位置

`wayfinder` 是一个**按情况选用的入口**，不是默认的起点。大多数工作仍然从 grilling 主导的 idea → ship 链条开始。当想法大到装不进一个会话时，你就用 wayfinder。它会在 [to-spec](https://aihero.dev/skills-to-spec) 处重新接上这条链条，因为理清后的地图会交接出去，而不做构建。

大部分工作发生在 wayfinder 调度的其他 skill 里。[grilling](https://aihero.dev/skills-grilling) 和 [domain-modeling](https://aihero.dev/skills-domain-modeling) 解决默认的任务类型，[prototype](https://aihero.dev/skills-prototype) 解决谈话无法解决的任务，[research](https://aihero.dev/skills-research) 作为 subagent 运行，这样它的阅读不会进入你的会话。[handoff](https://aihero.dev/skills-handoff) 负责把工作移进移出：把一场变得太大的对话移进地图，以及在会话中途出现支线任务时移出地图。其他情况由 [ask-matt](https://aihero.dev/skills-ask-matt) 在整套 skill 里为你指路。
