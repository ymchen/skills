## 它做什么

`grill-with-docs` 会就一个计划或设计访谈你，直到你和 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 对它有了同一份理解；在访谈过程中，它还会把词汇和那些艰难的决策写进你的 repo。它跑的是与 [grill-me](https://aihero.dev/skills-grill-me) 相同的访谈（一轮问题，然后等待，再下一轮），只是指向一个代码库。

它是**[有状态的](https://www.aihero.dev/ai-coding-dictionary/stateful)**。其他所有 grilling skill 都只把 [session](https://www.aihero.dev/ai-coding-dictionary/session) 留在你的脑子里；这一个会在磁盘上留下文件。当一个术语确定下来时，skill 会立刻把它写进 `GLOSSARY.md`，而不是到最后批量写入。当一个决策通过三道门槛时，skill 会把它写成一份 ADR。区别就是这些，而人们使用这个 skill 遇到的大多数麻烦也源于此。这些产物是真实 repo 里的真实文件，所以它们可能在你以为存在的时候缺失，也可能在多人写入时发生漂移。

## 何时使用

输入 `/grill-with-docs` 即可调用它，agent 不会自己主动使用。

在 repo 里开始一项改动时使用它，此时计划还很模糊，那件东西该怎么称呼也还没定。它是单次 session 的工具。你需要哪种 grilling skill，取决于你面前是什么：

| 你手上有什么 | 该用哪个 |
| --- | --- |
| 你根本不在一个 working directory 中工作 | [grill-me](https://aihero.dev/skills-grill-me) |
| 有一个 repo，以及一项一次 session 就能谈定的改动 | `grill-with-docs` |
| 一次 session 装不下的大工程（从零开始的项目、大型功能） | [wayfinder](https://aihero.dev/skills-wayfinder) |
| 一个完全没有领域文档的 repo，也没有具体在想哪个功能 | `grill-with-docs`，对着 repo 使用，而不是对着某项改动 |
| 一个卡在别人脑子里的知识上的决策 | [to-questionnaire](https://aihero.dev/skills-to-questionnaire) |

wayfinder 的分界取决于 session 数量：单次 session 的规划用 `/grill-with-docs`，多 session 的规划用 `/wayfinder`。

## 前置条件

这个 skill 会往你的 repo 里写东西，所以你需要身处一个可以安全写入的地方。确定下来的术语写到根目录的 `GLOSSARY.md` 词汇表里；如果根目录的 `GLOSSARY-MAP.md` 标明这个 repo 是多上下文的，就写到对应上下文的 `GLOSSARY.md`。决策写到 `docs/adr/`。这两处都只在 skill 需要时才创建。在第一个术语或决策定下来之前，什么都不存在，所以无需提前做任何设置。

它还需要另外两个 skill 就位，因为它自己的 `SKILL.md` 只有一行，把工作委托给它们。[grilling](https://aihero.dev/skills-grilling) 提供访谈，[domain-modeling](https://aihero.dev/skills-domain-modeling) 提供写作。只安装 `grill-with-docs`，得到的会是一个不能用的 skill。

## 书面记录

一场 session 会产生三样东西，它们的分量并不相同。

| 确定下来的东西 | 落在哪里 |
| --- | --- |
| 一个术语：项目自己对某件事物的叫法 | 在它确定下来的那一刻，就地写进 `GLOSSARY.md` |
| 一个难以逆转、不了解背景会觉得意外，而且是真正权衡取舍的决策 | `docs/adr/` 下的一份 ADR |
| 你决定的其他一切 | 只在对话里，别处没有 |

第三行才是容易让人栽跟头的那一行。`GLOSSARY.md` 只是一个词汇表。它不包含实现细节，不是 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)，也不是草稿笔记。一份 ADR 必须同时满足三个条件，所以大多数决策不够格，大多数 session 一份 ADR 也产不出。一场 session 如果产出了更凝练的词汇表、零份 ADR，那正是按设计在工作；但这也意味着你们达成共识的大部分内容，只存在于你们达成共识时的那个 [上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window) 里。把同一场对话交给 [to-spec](https://aihero.dev/skills-to-spec)，而不是把它[清空](https://www.aihero.dev/ai-coding-dictionary/clearing)。

词汇表是主要产出。这个 skill 建立的是领域语言：项目自己的用语，一次商定好，这样你、agent 和你的同事不必再重新琢磨它们。并非所有人都认同这能提升 agent 的表现。最有力的反对意见是：一个术语和它用平实语言展开的说法，从 [model](https://www.aihero.dev/ai-coding-dictionary/model) 那里得到的结果相同，这套词汇主要只是缩短了共享它的人之间的沟通。按这种看法，词汇表仍然有价值，但价值归于人类。

## 常见问题

**我应该用这个还是 `/wayfinder`？**
看范围。能在一个 session 里定下来的，就用这个；工程大到一次 session 装不下时，用 [wayfinder](https://aihero.dev/skills-wayfinder)，它会先把工作画成一张由决策 [任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket) 组成的地图。wayfinder 更慢、更密，在范围明确的功能上用它是最常见的错误。它不取代这个 skill，并且可以为地图中适合访谈的部分启动一轮 grilling session。

**它跑了，但没有出现 `GLOSSARY.md`，也没有 ADR。**
有两个已知原因。第一个是什么都不够格。ADR 需要三道门槛全部满足，而一场关于某项改动、没有新词汇的 session 也无从下笔。第二个是一个真实的 bug。当这个 skill 在另一个编排层里运行（spec-driven-development 的包装器、多 agent 框架、一条把它当作别人流水线中某一步来调用的规则）时，用户报告说写文件的那一半会悄无声息地不发生，而访谈仍然照常进行。这个 bug 已提交，尚未修复。如果你处在这样的环境中，在信任 session 的输出之前先检查一下 working directory。

**它一次把所有问题都问了，没给任何建议，也始终没提 `GLOSSARY.md`。**
那是这个 skill 没能加载它的两个依赖。由于 `SKILL.md` 只有一行委托，没有加载 [grilling](https://aihero.dev/skills-grilling) 和 [domain-modeling](https://aihero.dev/skills-domain-modeling) 的 agent 只能猜 grilling 是什么意思，结果你会一次性收到所有问题，毫无结构。部分加载更让人困惑：`grilling` 加载了，`domain-modeling` 没加载，你会得到一场不错的访谈，却没有书面记录。它发生的频率取决于模型和 [effort](https://www.aihero.dev/ai-coding-dictionary/effort) 等级，这是关于这个 skill 报告最多的问题。如果你怀疑是这种情况，直接问 agent 它加载了哪些 skill。

**我其他那些决策都去哪了？**
只在对话里。这是关于这个 skill 最严重的未解决抱怨。词汇表不是 spec，大多数答案够不上一篇 ADR，也没有任何记录把每个已经定下的答案和一份 spec、一个任务（ticket）和一项测试关联起来。后面的步骤会把精确的答案（顺序保证、否定式要求、数值默认值）软化成语义更弱的文字，结果看起来完整，却漏掉了你当初定下的东西。目前，请保留这场 session，把它直接喂给 [to-spec](https://aihero.dev/skills-to-spec)。然后对照你自己的回答重新读一遍 spec，而不要假设它已经捕捉到了。

**我可以把它指向一个完全没有文档的现有 repo 吗？**
可以。对于没有 ADR、没有领域语言、也没有设计原则的代码库，这就是合适的 skill：调用它，并说 “help me document my repo”。用户经常把它和 [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 搭配起来，用来建立或修复 `GLOSSARY.md`。要准备好引导它。它会读代码，并就发现的东西问你，而由你决定代码库里已有的哪些词才是对的。

**session 结束时我应该做什么？**
这个 skill 的收尾消息往往很开放，这是一个已知问题。在主流程里，答案是同一次对话中的 [to-spec](https://aihero.dev/skills-to-spec)。如果改动小到可以马上动手做，就直接去 [implement](https://aihero.dev/skills-implement)。

**它为什么叫这个名字？**
没人对这个名字满意。有一个尚未实施的建议是把它改名为 `grill-domain-model`，这个名字更准确地描述了它的行为。这件事没有任何进展。如果哪天真的改名，文档页也会一起搬走，URL 也会跟着变。

## 它正常工作的标志

- `GLOSSARY.md` 在 session *进行期间*逐个术语地变化，而不是到最后一次性冒出来。
- 词汇表读起来是纯粹的词汇（你项目自己的用语，定义严密），不包含实现细节，也没有像 spec 那样的文字。
- 代码库能回答的问题，靠读代码库来回答，而不是拿去问你。
- 你得到的 ADR 很少，甚至没有；得到的那些，也是你一想到还要再争一遍就烦的决策。
- 它会质疑你用过的某个词，因为你现有的词汇表对它有不同的定义。

## 它在整体中的位置

`grill-with-docs` 是主构建链的排头：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

它出现在任何东西被写成 spec 之前。它产出的共同理解和已经定下的词汇，[to-spec](https://aihero.dev/skills-to-spec) 之后无需再次访谈就能直接综合出来。它的近邻是 [grill-me](https://aihero.dev/skills-grill-me)，同样的访谈，但没有 repo 也没有文件；以及 [domain-modeling](https://aihero.dev/skills-domain-modeling)，它所驱动的词汇表与 ADR 的纪律。两者都用 [grilling](https://aihero.dev/skills-grilling) 这个 primitive 来做访谈。在它的上游，[wayfinder](https://aihero.dev/skills-wayfinder) 为一次 session 装不下的工程画地图，可以把地图中的部分内容再交回给它。当你不确定哪个 skill 或流程合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
