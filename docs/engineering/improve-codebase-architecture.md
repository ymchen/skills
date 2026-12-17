## 它做什么

`improve-codebase-architecture` 会扫描代码库，寻找**深化机会**。这些地方指的是：一个浅模块（接口几乎和它隐藏的东西一样复杂）可以变成一个深模块。它会把它们写成一份自包含的 HTML 报告，然后针对你选中的那一个，用 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 把你追问一遍。

它从不改动代码。整个运行只会产生一段对话和一个位于操作系统临时目录里的 HTML 文件。重构由你稍后在一个单独的 [session](https://www.aihero.dev/ai-coding-dictionary/session) 里，走正常的构建流程来完成。这使它更像一次勘察，而不是一个重构工具，所以你可以把它用在一个还没准备好动手的代码库上。

有两道筛选能防止报告变成泛泛的清理建议。第一，每个候选都必须通过**删除测试**：如果删掉这个模块，它的复杂度会移到一个更小的接口后面，还是分散到各个调用方？只有前一种情况才会得到一张卡片。第二，除非你把它指向某个特定区域，否则它会先读最近的提交历史，把扫描重点放在经常改动的路径上。在没人碰的代码里做加深，是一次永远收不回成本的重构。

## 何时使用

你要输入 `/improve-codebase-architecture` 来调用它；[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自己来用它。

它不是主构建循环里的一步。你定期运行它，为改进代码库攒下更多待办工作。人们会在四种情况下用它：

| 情况 | 使用方式 |
| --- | --- |
| 日常维护 | 每隔几天，或者有空的时候跑一次，免得结构在功能之间慢慢退化。 |
| 大型开发之前 | 把它指向 [spec](https://www.aihero.dev/ai-coding-dictionary/spec) 并问“怎样让这个改动变得容易？”这是对它最有效的提示方式。 |
| 棕地代码审计 | 在一个庞大、没有结构或是 [vibe-coded](https://www.aihero.dev/ai-coding-dictionary/vibe-coding) 的仓库上运行它，看看它现在是什么状况。 |
| 遗留代码的测试工作 | 在给无法测试的代码写测试之前，用它找出缺失的 seam。 |

它容易和这些同类 skill 混淆：

- 要设计一个你已经选好的模块，用 [codebase-design](https://aihero.dev/skills-codebase-design)。这个 skill 负责找到要处理的模块，而 `codebase-design` 才是设计它的地方。
- 如果整个工作大到一次 session 装不下，用 [wayfinder](https://aihero.dev/skills-wayfinder)。
- 如果“这个具体的东西坏了”，用 [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)。当真正的发现是没有好的 seam 能锁住这个 bug 时，它会把你送回这里。

## 前置条件

运行它没有任何前置条件。如果存在 `GLOSSARY.md`，或者 `docs/adr/` 里有 ADR，它会读取它们，并使用你所在领域自己的名词。这样一份候选读起来就是“加深 Order intake 模块”，而不是“重构 FooBarHandler”。

它会写到两个地方。报告写到 `<tmpdir>/architecture-review-<timestamp>.html`，在仓库之外。在 grilling 循环中，它会补充或打磨 `GLOSSARY.md` 里的术语，如果该文件不存在就创建它。它还会提议把一个被驳回的候选记录为 ADR，这样以后的运行就不会再提它。

## 深度，以及寻找深度的报告

这个 skill 建立在一个概念之上：**深度**。深模块把大量行为放在一个小而稳定的接口后面。浅模块则通过一个几乎和底层代码一样宽的接口暴露自己的实现。报告寻找三种形式的浅薄：

- 只为可测试性抽出来的纯函数，而真正的 bug 出在调用方使用它们的方式上（没有 **locality**）。
- 越过自己的 **seam** 向外泄漏的模块。
- 不打开五个文件就没法理解的一个概念。

针对每一种，它都会提出能解决问题的加深方案。

每个候选是一张卡片，包含涉及的文件、摩擦点、用平实语言写的解决方案、以 **locality** 和 **leverage** 说明的收益、一张前后对比图，以及一个强度徽章。

| 徽章 | 对你意味着什么 |
| --- | --- |
| `Strong` | 删除测试明确通过，摩擦也是真实存在的。这些要认真对待。 |
| `Worth exploring` | 看似可行的加深，但回报取决于代码接下来往哪儿走。 |
| `Speculative` | 为了完整起见列上。大多数可以忽略。 |

报告以一条**首选推荐**结尾，也就是它会先做的那个候选。然后这个 skill 会停下来，问你想探索哪一个候选。到这一步，你还没有做出任何决定，代码也没有改变。

## 选定之后会发生什么

当你选中一个候选后，会针对它开始一场 [grilling](https://aihero.dev/skills-grilling) 会话。它会覆盖各种约束、seam 后面放什么、哪些测试能保留，以及加深后的接口应该是什么样子。那场会话的输出是一个决定，而不是一份 diff。接下来走常规流程：把这个决定带进 [to-spec](https://aihero.dev/skills-to-spec)，然后 [to-tickets](https://aihero.dev/skills-to-tickets)，再 [implement](https://aihero.dev/skills-implement)。

## 常见问题

**它围绕一个想法追问了我一个小时，却没给我看选项。能关掉吗？**

能。在调用它的时候说一声（“别追问，直接给我看报告”）。这是关于这个 skill 最常见的抱怨。有位用户喜欢它，说它是“一种便利的途径，能得到对改进的透彻分析”，但在加入 grilling 循环之后，发现它“几乎没法用”。在他们的会话里，它只提出一个方案，然后问了“几十个乃至上百个问题”。设计意图是先出报告，只在你选中的候选上才开始 grilling。但能力较弱的 [models](https://www.aihero.dev/ai-coding-dictionary/model) 会直接跳去就它想到的第一个点子做访谈。那个讨论串里的结果因模型不同差别很大。这是一个尚未解决的 issue，这个 skill 至今也没有成文的 no-grill 模式。

**报告打开后是没有样式、没有图表的原始 HTML。发生了什么？**

这份报告从 CDN 加载 Tailwind 和 Mermaid，所以打开时需要网络访问。如果有东西挡住了这些脚本，页面会毫无报错地坏掉。在报告的案例中，一个安全 hook 要求 SRI 哈希。agent 加上了哈希，但 CDN 发给浏览器的字节，和算哈希的 `curl` 拿到的字节不一样，于是浏览器屏蔽了脚本。离线和受限的环境也有同样的问题。agent 看不到这一点，因为它从不渲染页面。变通办法是要求内联 CSS 和手工绘制的 SVG 图表，而不是 CDN 那套方案。这是一个尚未解决的 issue。

**它给了我十二个候选。我该在同一个 session 里逐个做完，还是开一个新的？**

每个 session 只用一个候选。如果你在一个对话里处理好几个，[context window](https://www.aihero.dev/ai-coding-dictionary/context-window) 会同时被报告、grilling、domain-model 的修改和代码改动填满。报告只是一个临时文件，所以要带走的是候选，不是文件。选一个，grill 它，再把决定带进 `/to-spec`。把其余的变成 [任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)，以后可以分别拣起来。把选中的改进写进 spec，而不是直接去实现。人们经常问这个问题，而这个 skill 本身没有记载任何流程。

**我该怎么给它写提示词？**

用你接下来要做的东西提示它。如果接下来有一次大型开发，就把它指向 spec，问“怎样让这个改动变得容易？”不带提示运行的话，它会自己去找热点。那对日常维护来说没问题，但有一个方向会让报告更可操作。

**它能用在大型遗留代码库上吗？**

部分可以。它在缺少一致结构的大型既有代码库上效果不错，也是任何一次性结构梳理之后推荐的日常维护工具。但项目已经失控的用户报告说，它“帮了一点忙，但好像还是不够用”。一位维护八年老代码库的开发者报告说，模型在原地打转，尽管同一个 skill 在整洁的仓库上能画出干净的图。目前还没有针对这种情况的专门 `/refactor` skill。如果代码库没有共享词汇，先运行 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 创建一套。这通常会让这个 skill 的输出好得多。

**它和 `/codebase-design` 有什么区别？**

`/codebase-design` 是一份参考，不是会话的驱动者。它提供词汇（module、interface、depth、seam、adapter、leverage、locality），而这个 skill 使用它。如果你把 `/codebase-design` 当作任务交给一个全新的 agent，它会以一种已知的方式失败。它没有自己的流程可循，于是 agent 会自己编一个，重新探索代码，运行很长时间才问你点什么。运行这个 skill，让它来用那一份。

**它会不会告诉我代码库没问题？**

很少，所以开始之前要知道这一点。这个 skill 的存在就是为了输出发现，所以它往往会产出候选，而不是得出“没有问题”的结论。用强度徽章来校正这一点。如果报告里的每个候选都是 `Speculative`，那它就是什么都没找到。

**它能在 Codex 或其他 harness 里用吗？**

部分可以。探索步骤直接点名了 Claude Code 的 `Agent` 工具和 `subagent_type=Explore`。没有这个工具的 [harness](https://www.aihero.dev/ai-coding-dictionary/harness) 可能会跳过并行探索，而不是用自己对应的工具。skill 仍会运行，但扫描没那么彻底。有人提议过一份不依赖特定 harness 的重写，但还没有合并。

**在 TypeScript 里到底要怎么实现深模块？**

这个 skill 没有提供一个好答案。人们经常想要一份 `TYPESCRIPT.md`，为这些原则给出具体的文件和模块布局，但它并不存在。这个 skill 会告诉你加深该放在哪里、seam 后面该放什么。你得自己把它变成包或目录结构。

## 它正常工作的标志

- 候选用的是你领域里的概念，而不是编出来的类名：是“Order intake 模块”，不是“FooBarHandler”。
- 候选落在你最近编辑过的文件里，而不是仓库里没人碰的地方。
- 运行期间没有任何代码被改动。唯一的新文件是临时目录里的 HTML 报告。
- 它在报告之后就会停，问你想选哪个候选。不会自己往下走。
- 每张卡片都用 locality 或 leverage 解释回报，并说明哪些测试会变简单，而不只是说“这样更干净”。
- 当你因为一个持久的理由驳回某个候选时，它会提议记录一条 ADR，这样下次运行就不会再提它。

## 它在整体中的位置

`improve-codebase-architecture` 是**定期维护**。你每隔几天运行它，不在任何链条里，只是为了把活排上队，而不是去干这些活。它的邻居：

- [codebase-design](https://aihero.dev/skills-codebase-design) 拥有每个候选都会用到的 depth 与 seam 词汇。
- [grilling](https://aihero.dev/skills-grilling) 在你选定候选之后走一遍 decision tree。
- [domain-modeling](https://aihero.dev/skills-domain-modeling) 在你做决定的过程中让 `GLOSSARY.md` 和 ADR 保持最新。

它的产出是一个想法，这个想法从 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 或 [to-spec](https://aihero.dev/skills-to-spec) 回到主构建流程。它在主流程末尾的对应物是 [retro](https://aihero.dev/skills-retro)。这个 skill 改进 agent 工作所在的代码，而 `retro` 在一次构建之后改进它周围的环境（检查、标准、steering 文件）。至于哪个 skill 适合哪种情况，[ask-matt](https://aihero.dev/skills-ask-matt) 是整套 skill 的路由器。
