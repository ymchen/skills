## 它做什么

`grilling` 是那种在任何人动手之前，对一个计划、一个决策或一个想法做压力测试的访谈循环。它把主题映射成一棵 **设计树**：每个决策都分出挂在它下面的决策，然后逐个分支地访谈你，直到没有任何假设还是没说出口的。

它不会一次只问一个问题，也不会一次把全部问题问完。每一**轮**会问整个**可开始任务集合（frontier）**：所有前置条件已经敲定的决策，别的都不问。如果两个问题有依赖关系，它们绝不会出现在同一轮；一个取决于尚未得到的回答的问题，属于后面的一轮。你的回答敲定决策，frontier 向外扩展，下一轮就问它解锁了什么。十三个问题通常大约三轮就能问完，而不是十三轮。

## 何时使用

输入 `/grilling`，或者在一个任务合适时，[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 会自己来用它。它是 grilling 家族里唯一一个 model-invoked 的 [skill](https://www.aihero.dev/ai-coding-dictionary/skill)，所以你很少会亲手输入它。通常是你*确实*输入过的某个 skill 替你来运行它。

直接输入 `/grilling`，你得到的就是单纯的访谈，没有别的。如果你想要的不止这些：

| 你面对的情况 | 该用哪个 |
| --- | --- |
| 你不在工作目录里 | [grill-me](https://aihero.dev/skills-grill-me)：同一个 [session](https://www.aihero.dev/ai-coding-dictionary/session)，但用的名字是 agent 永远不会自己去触发的 |
| 你在工作目录里 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs)：同一个 session，而且它会边聊边写 `GLOSSARY.md` 和 ADR |
| 一份大得一次 session 装不下的工作 | [wayfinder](https://aihero.dev/skills-wayfinder)：它画出一张地图，并在决策任务里运行 grilling |
| 光靠说定不下来的问题：某个东西应该看起来或摸起来怎样 | [prototype](https://aihero.dev/skills-prototype)：把一次性的版本做出来，再回来 |
| 你自己写的、需要访谈的 skill | 在它里面调用 `/grilling`，而不是另写一套访谈 |

## 轮次、frontier，以及谁做决定

这个 skill 建立在三个概念上。

**设计树**是主题的模型：决策，以及挂在它们下面的决策。**可开始任务集合（frontier）**是所有前置条件都已敲定的决策的集合：也是 agent 目前唯一能问的问题。**一轮**就是一个 frontier，完整地问完，也完整地回答完。

在一轮里，每个问题都有固定的格式：编号，标题放在 `❓` 后面，然后是正文，然后是 agent 的推荐答案，单独放在一行 `➡️` 上。这个格式让你可以按编号来回答一整轮（“1 是，2 第二个选项，3 否，原因如下”），而不必把问题再引述回去。这个格式有一个已知的问题。推荐答案有时会*反对*问题本身的措辞，所以同意推荐答案意味着对这个问题回答“否”。遇到这种情况，就回答推荐答案，并说明这一点。

设计的另一半是事实和决策之间的分工。事实是这个 skill 自己的工作。当一个 frontier 问题需要某个 [environment](https://www.aihero.dev/ai-coding-dictionary/environment) 能确定的事情时，agent 会派一个 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) 去查，而不是问你。决策是你的，agent 必须等你的决定。一个运行 `grilling` 却自己回答自己决策的 agent，已经把该 skill 弄坏了。当 frontier 为空时，会话结束。然后 agent 会等你确认双方达成了共同理解，再根据你们商定的内容行动。

frontier 有一个限制。它是 agent 凭判断选出来的，不是从图上算出来的。所以它可能把两个问题放进同一轮，后来才发现一个答案本来会改变另一个。唯一的防护措施是告诉它。这会在下一轮重新打开受影响的那个分支。

## 哪些内容在这里，哪些在包装 skill 里

这一页讲的是机制。包装 skill 的页面回答人们最常问的问题。

| 问题 | 在哪里回答 |
| --- | --- |
| 设计树、frontier、轮次、问题格式、事实与决策 | 这里 |
| 一次 session 该持续多久，一个光靠说回答不了的问题该怎么办，怎样避免一味点头附和 | [grill-me](https://aihero.dev/skills-grill-me) |
| 什么会被写进 `GLOSSARY.md`，什么会成为 ADR | [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |

## 常见问题

**我能回到一次只问一个问题吗？**
能，而且很大一部分用户就是这么做的。把下面这句加进你全局的 `CLAUDE.md`：

```
When grilling, ask one question at a time.
```

不是每个人都喜欢基于轮次的默认做法。读得慢的人、用第二语言工作的人，或者用逐个提问的格式帮助自己集中注意力的人，都报告说一次一个问题对他们更有效。这个退出选项是受支持的设置，不是变通办法。

**`/batch-grill-me` 去哪儿了？**
它进了这个 skill。基于轮次的提问曾短暂地作为一个单独的 skill 发布，后来并入了 `grilling` 本身，所以所有建在这个原语之上的东西（`grill-me`、`grill-with-docs`、`triage`、`wayfinder`）一下子就都有了。现在没有 `batch-grill-me` 可安装，也没有单独的逐个提问 skill；上面那行 `CLAUDE.md` 就是回到一次一个问题的办法。

**一次问完整的一轮，肯定会丢掉我前面的回答本来会引出的问题。不是吗？**
这是对轮次最常见的反对意见，而 frontier 回答了它。一轮里只包含互不依赖的问题，所以一轮里没有任何一个回答会让同一轮里的另一个问题失效。你的回答仍然会改变后面的问题，因为 agent 会从头算出每一轮。你确实会失去一些东西，但比“一次问完所有问题”所暗示的要少。见上面 frontier 的限制。

**它问完了问题，然后就开始写代码了。**
确认关口就是为这个存在的。这个 skill 的结束时刻是你认可双方达成了共同理解的时候，而不是 frontier 为空的时候。能力较弱、速度较快的 [models](https://www.aihero.dev/ai-coding-dictionary/model) 仍然会跳过这道关口。用户最常在低投入或非前沿的模型上报告这种情况：它们把“访谈直到达成共同理解”压缩成了几个问题加一份提纲。如果你的模型也这样，可靠的解决办法是在你自己的 `AGENTS.md` 或 `CLAUDE.md` 里加一句，告诉 agent 未经许可不要开始实现。

**它自己回答了自己的问题，而不是来问我。**
那是那次运行里的一个 bug，也是这个 skill 的文本要把事实和决策分开的原因。最常见的情况是另一个 skill 运行 `grilling` 来解决一个任务（ticket），而 agent 把这件事当成可以继续往前走的许可。同一个约束也是没有异步模式的原因。有人想要一个读 GitHub issue 然后发一份汇总决策备忘录的变体，那是另一个 skill，因为一场没人回答的 grilling 会话产出的是 agent 的意见，而不是你的。

**我能给问题数量设个上限吗？**
不能，而且设上限是故意不在范围内的。有些计划需要三个问题，有些需要五十个；固定的天花板要么截断困难的情况，要么在容易的情况下显得武断。预期的控制方式是平实的语言。叫它收尾，或者停下来，按现状接受这个计划。如果一次会话跑得很久，原因通常是范围太大；把工作拆开，分别 grill 每一块。

**我只单独装了 `grill-me`，结果什么也没发生。**
`grill-me` 是一个只有一行的 skill，全部正文就是“运行一次 `/grilling` 会话”，所以它也需要安装这个 skill。`grill-with-docs` 也是如此，它还需要 [domain-modeling](https://aihero.dev/skills-domain-modeling)。安装整套就能避免这个问题；如果选择性安装，就得把原语也一起装上。

**`grill-with-docs` 运行了，但它从来没加载 `grilling`。**
这是一个真实的 bug，至今未修，用户在各类 [harnesses](https://www.aihero.dev/ai-coding-dictionary/harness) 和模型上都报告过。一个 skill 提到另一个 skill，并不一定会让那个 skill 被加载，而 `grill-with-docs` 提到了两个。征兆是一场会话一口气把什么都问了，却没有推荐答案。这说明模型是在即兴做访谈，而不是在运行这一套。直接问 agent 它有没有加载 `grilling` 和 `domain-modeling`，通常就能补救。

## 它正常工作的标志

- 一轮到来时是一个编号列表，每个问题的推荐答案单独占一行 `➡️`，你可以按编号回答整轮。
- 一轮里没有任何问题需要先得到同一轮里另一个问题的回答。
- 后面的轮次会问到第一轮不可能问到的东西。
- 它会去查事实（读文件、派 subagent），而不是问你本来能自己查到的东西。
- 它会在最后停下来，请你确认双方达成了共同理解，而不是直接开工。
- 问题数量保持很多，而轮次数量保持很少。

## 它在整体中的位置

`grilling` 是一个**原语**，不是你会安排的一个步骤：它是访谈技巧的唯一事实来源，只放在一处，这样每个需要访谈的 skill 都会来用它，而不是自己发明一套。[grill-me](https://aihero.dev/skills-grill-me) 和 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 是它两个 user-invoked 入口，而 `grill-with-docs` 是主构建链条的起点，排在 [to-spec](https://aihero.dev/skills-to-spec) 之前。[wayfinder](https://aihero.dev/skills-wayfinder) 用它来解决决策任务，[triage](https://aihero.dev/skills-triage) 用它把一份含混的报告 grill 成一份可用的报告，[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 则在你选定了要加深的候选之后用它走完设计树。当你拿不准哪个入口合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
