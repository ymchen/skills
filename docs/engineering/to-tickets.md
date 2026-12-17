## 它做什么

`to-tickets` 接收一份计划、一份 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)，或你正在进行的对话，把它拆成 issue tracker 上的一组 **[任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)**。每个任务都声明自己的**前置依赖**：其他必须先完成、它才能开始的任务。

每个任务都是一个 **tracer bullet**：一条窄而完整、贯穿改动每一层（schema、API、UI、测试）的路径，一落地就能单独演示。这正是这个 skill 与那种显而易见的分工方式（一次切一层，最后再集成）的不同之处。它还会把每个任务的大小调到刚好放进一个全新的[上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window)，因为接手这个任务的 [session](https://www.aihero.dev/ai-coding-dictionary/session) 从没见过你的 spec。

## 何时使用

输入 `/to-tickets` 来调用它。[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自己主动用它。

| 你在什么阶段 | 该运行什么 |
| --- | --- |
| 你有一个 spec issue，而且构建要跨好几个会话 | `/to-tickets`，或 `/to-tickets #<spec_issue>` |
| 计划只在对话里，从没写下来 | `/to-tickets` 直接读这个对话串，不需要 spec |
| 整个改动能放进一个上下文窗口 | [implement](https://aihero.dev/skills-implement)，跳过任务 |
| 什么都还没定 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，然后 [to-spec](https://aihero.dev/skills-to-spec) |
| 一张 [wayfinder](https://aihero.dev/skills-wayfinder) 地图已经梳理清楚 | 先用 [to-spec](https://aihero.dev/skills-to-spec) 把地图收拢，再运行 `/to-tickets` |

`to-tickets` 产出的任务按构造就是 agent 可以直接开工的。不要对它们运行 [triage](https://aihero.dev/skills-triage)。triage 是给来自别人的工作用的。

## 前置条件

`to-tickets` 会发布到 tracker，所以 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 必须已经为这个仓库配置了一个 tracker，以及 triage 标签的词汇表。两种都行：GitHub 或 Linear 这样的真实 tracker，或者 `.scratch/` 下的本地 markdown 文件，后者不需要额外设置就能用。

## tracer bullet，而不是分层

**水平**切片交付改动的一个层。在每一层都落地之前什么都不能用，而且每个任务的验收标准都得伸进另一个任务负责的工作里。**垂直**切片（tracer bullet）一次交付一条贯穿所有层的薄路径，所以它自己能验证，也对它评判的一切负责。

这是人们最常打破的规则。有个团队跑过一个按层切分的 26 个任务的栈（corpus、producer、aggregator、selector），每个关闭的任务大约有二十次 agent 运行，其中约四分之三是返工。他们自己的事后复盘把每一类失败都追到了水平切片，而不是实现上。

在发布任何内容之前会发生两件事。`to-tickets` 会寻找 prefactoring（“先把改动变简单，再做简单的改动”这一原则），并把这类工作排在最前面。然后它把拆分结果列成一个编号清单，向你提问：粒度对吗，前置依赖是真的吗，有什么该合并或拆分的吗。你批准之前，什么都不会进 tracker，而那个问答就是提反对意见的地方。

## 前置依赖

这些依赖是产物的重点。它们有两种工作方式，取决于用的 tracker：

| Tracker | 依赖记在哪里 | 你怎么按它工作 |
| --- | --- | --- |
| 本地 markdown | 每个任务一个文件，位于 `.scratch/<feature>/issues/<NN>-<slug>.md`，纯文本，按前置任务优先编号 | 从上到下，手动 |
| 真实 tracker（GitHub、Linear） | 原生的依赖链接，或在 tracker 支持时用 sub-issue | 前置任务都已完成的任务在**可开始任务集合（frontier）**里，可以认领 |

无论哪种方式，依赖都活在任务里。tracker 只决定能不能对它们并行采取行动。`to-tickets` 产出产物；运行它（一次一个会话，还是一队一起）是你的事，不是这个 skill 的事。

## 大范围重构的例外

有一种形态会打破 tracer bullet 规则。**大范围重构**是一次机械性改动（重命名一列、给共享符号改类型），它的**爆炸半径**覆盖整个代码库。一次编辑会打断成千上万个调用点，所以没有哪个垂直切片能绿色落地。

`to-tickets` 改为把它排成 **expand-contract**：

- **扩展**：在旧形式旁边加上新形式，这样什么都不会坏。
- **迁移**：按爆炸半径的大小分批迁移调用点（每个 package、每个目录），每批一个任务，每个都由扩展那一步阻塞。旧形式还在，所以 CI 保持绿色。
- **收缩**：没有调用方之后删掉旧形式，放在一个被所有迁移批次阻塞的任务里。

如果连批次自己都保持不了绿色，就让它们共享一个集成分支，并全都阻塞一个最后的集成并验证任务。CI 只需要在那个任务上绿。

## 常见问题

**三行改动生成了十二个任务。**
拆分过度是这个 skill 被报告最多的问题，很多用户都见过。[model](https://www.aihero.dev/ai-coding-dictionary/model) 默认按原子单位拆，丢掉了让它们有意义的归组。问答环节就是修这个的地方：让它合并任务，它就会合并。另外还有下限：如果整个改动能放进一个上下文窗口，你根本不需要这个 skill，直接去 [implement](https://aihero.dev/skills-implement)。

**任务按层拆了出来：schema 全在一个，API 全在另一个。**
这正是垂直切片规则要防的失败，而这个 skill 有时还是会产出它。在问答环节抓住它：对每个任务问一个问题，这个做完之后我能演示什么？没有答案的任务就是水平切片。有些人出于这个原因给每个任务加一行“demo path”，并报告说这样会把模型推向垂直切片。

**在 GitHub 上，这些任务没有作为 spec issue 的 sub-issue 创建。**
这在十几次运行、好几个模型上都有报告，[最完整的记录见 issue #554](https://github.com/mattpocock/skills/issues/554)。已修复：`to-tickets` 现在会把每个任务变成其来源 issue 的 sub-issue，GitHub tracker 模板也给出了命令（`gh issue create --parent <n>`，`gh` 2.94+）。重跑 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 来刷新旧的 `docs/agents/issue-tracker.md`。

**“Blocked by”被写进了 issue 正文里，而不是真正的阻塞链接。**
这是同一类问题，[见 issue #513 的报告](https://github.com/mattpocock/skills/issues/513)，其中 agent 甚至说 GitHub 根本没有原生的阻塞关系。其实有：`gh issue create --blocked-by 12,15`。因为 skill 先发布前置任务，它们的编号在创建时总是拿得到。正文文本本该是没有原生依赖的 tracker 的后备手段，不是默认做法。现在，依赖是原生的时候，任务模板会省略 `## Blocked by`。

**本地的任务放在哪里？v1.1 的说明里提到的是根目录下的 `tickets.md`。**
确实说过，那是个 bug。单个共享文件在并行 agent 写入时还会造成竞态条件。本地模式现在每个任务一个文件，位于 `.scratch/<feature-slug>/issues/<NN>-<slug>.md`，按依赖顺序，和本地 tracker 模板早已描述的布局一致。`NN` 前缀是真正的任务 ID，所以 `/implement 03` 能用，不用重新敲一遍长标题。

**它读我的 spec 时总是被截断。**
特别大的 spec 可能超出 tracker issue 能干净地返回的量。没有本地副本可以退回去，所以 agent 会花掉一次次[工具调用](https://www.aihero.dev/ai-coding-dictionary/tool-call)去取片段，永远到不了结尾。在 `/to-spec` 和 `/to-tickets` 之间不要 [clear](https://www.aihero.dev/ai-coding-dictionary/clearing) 或 [compact](https://www.aihero.dev/ai-coding-dictionary/compaction)。把它们放在同一个上下文窗口里跑，agent 就永远不必回头去取 spec。

**验收标准什么也没评判：有些在动工之前就已经通过了。**
模板要求写标准，却没说它们能不能失败，所以会这样。反复出现的有三种：在基线 commit 上就已成立的标准；只有另一个任务里的工作才能满足的标准；还有只复述请求、不从产物推导出来的标准。垂直切片能防住大部分，因为交付新行为的切片在基线 commit 上按构造就会失败。这个检查还是值得手动做：对每条标准，说出能证明它为假的观察，并确认它在实现者起点的 commit 上失败。

**任务发布了。我到底怎么运行它们？**
这个 skill 停在产物上，没有自动派发模式。派发是手动的：看板子，数一数没有未完成前置任务的任务有几个，就开同样多的 agent 会话。给每个任务一个全新的上下文，会话之间清空。在 GitHub 和本地 markdown 上，[implement](https://aihero.dev/skills-implement) 跑完时都不能可靠地关闭或勾掉任务，所以任务的状态你自己更新。

## 它正常工作的标志

- 每个任务都答得上来“这个做完之后我能演示什么？”，而且答案是行为，不是某一层。
- 在任何内容发布之前，清单会以编号形式回到你手上，每个都带一行“Blocked by”。
- 排在最上面的任务没有前置任务，能马上开始。
- 任务正文里没有任何文件路径或行号，除了原型产出的一段代码片段。
- 每个任务读起来都像一个全新会话能独立完成的事，不需要你在场。
- 如果找到了前置重构，它排在顺序的最前面，而不是混在功能任务里。

## 它在整体中的位置

`to-tickets` 是主构建链里的一步：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

上游是 [to-spec](https://aihero.dev/skills-to-spec)，它交给你一份定稿的 spec 供你切分。两者要放在同一个上下文窗口里，中间不要 clear。下游是 [implement](https://aihero.dev/skills-implement)，它每个全新会话建一个任务，驱动 [tdd](https://aihero.dev/skills-tdd) 写测试，最后用 [code-review](https://aihero.dev/skills-code-review) 收尾。[implement-spec](https://aihero.dev/skills-implement-spec) 是另一条向下的路：它把同样的前置依赖当成任务图来读，在一个集成分支上并行建好每个就绪的任务。拿不准哪个 skill 或流程合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会给你指路。
