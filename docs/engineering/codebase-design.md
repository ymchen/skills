## 它做什么

`codebase-design` 固定了设计模块时使用的词汇：**模块**、**接口**、**深度**、**seam**、**适配器**、**杠杆**、**局部性**。它精确定义每一个词，禁用那些松散的替代说法（“组件”、“服务”、“API”、“边界”），并说明由此得出的几条原则。

它是一份参考，不是一个流程。它不运行任何循环，不产出任何产物，也从不停下来问你问题。其他所有涉及设计的 skill 都使用它的词汇。单独使用它时，它给你词汇，然后就结束了。调用它之前请知道这一点。如果你把一个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 指向一个既没有流程也没有停止规则的 skill，然后说“开始”，agent 就会自己发明一套流程。下面的问题展示了那是什么样子。

## 何时使用

输入 `/codebase-design`，或当设计任务适合时，agent 会自动使用它。

当你已经知道要重新设计哪段代码，并且需要思考它的形状时使用它：seam 放在哪里，接口能小到什么程度，一次抽取是否能减少调用方的复杂度。也可以用它来平息关于某个设计词是什么意思的争论。

有几个 skill 与它相近。按你面对的问题来选：

| 问题 | 该用的 skill |
|---|---|
| 一个模块的形状：它的接口、它的 seam、它的深度 | `codebase-design` |
| *领域里的词*：“account”有三个意思，两个人对“cancellation”的理解也各不相同 | [domain-modeling](https://aihero.dev/skills-domain-modeling) |
| 你还不知道要重新设计*哪一个*模块 | [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture)（找出候选的调研） |
| 你想要有人对设计提出质疑，而不只是给它起个名字 | [grilling](https://aihero.dev/skills-grilling) |
| 有具体的行为要构建，而且你想要经得起重构的测试 | [tdd](https://aihero.dev/skills-tdd) |

## 术语表

术语表就是 skill 本身。这个 skill 相对于其他词来定义每一个术语，并给每个术语配上它所取代的那个词。

| 术语 | 含义 | 不要这么说 |
|---|---|---|
| **模块** | 任何有接口和实现的东西。刻意不限定尺度：一个函数、一个类、一个包、一个跨层的切片都可以。 | unit, component, service |
| **接口** | 调用方为了正确使用它必须知道的一切：类型签名，加上不变量、顺序约束、错误模式、必需的配置、性能特征。 | API, signature |
| **深度** | 接口上的杠杆：调用方或测试每学一单位接口，能触达多少行为。**深**：小接口后面藏着大量行为。**浅**：接口几乎和实现一样复杂。 | 无 |
| **Seam** | Michael Feathers 的术语：你可以在不修改那个地方本身的情况下改变行为的地方。它是接口的*位置*，而把它放在哪里是一个独立的决定，与它后面放什么无关。 | boundary |
| **适配器** | 在 seam 上满足某个接口的具体东西。它命名的是一种角色，而不是一类东西：内存中的 fake 和 Postgres repo 都是适配器。 | 无 |
| **杠杆** | 调用方从深度中得到的收益：每学一单位接口，获得更多能力。 | 无 |
| **局部性** | 维护者从深度中得到的收益：变更、bug 和验证都留在一个地方，所以一次修复覆盖所有调用方。 | 无 |

这个 skill *不*把深度定义为实现代码行数与接口行数之比，那是 Ousterhout 自己的定义。那个指标会奖励往实现里灌水，所以这个 skill 改用“深度即杠杆”的定义。

## 四条原则

- **深度是接口的属性，不是实现的属性。** 一个深模块内部可以由可替换的小部件搭建而成。调用方只是看不到它们。一个模块可以有供自身测试使用的内部 seam，以及位于其接口上的一条外部 seam。
- **删除测试。** 想象把这个模块删掉。如果复杂度消失了，它只是一个直通层。如果复杂度在 N 个调用方那里重新出现，它就隐藏了真正的复杂度。
- **接口就是测试面。** 调用方和测试穿过同一条 seam。如果你想测试接口*之后*的东西，这个模块的形状就不对。
- **一个适配器意味着假想的 seam。两个适配器意味着真实的 seam。** 除非确实有东西会跨过 seam 发生变化，否则不要切出一道 seam。只有一个适配器的 seam 只是多了一层间接。

还有两个配套文件走得更远，skill 按需读取它们，而不是一开始就读。[DEEPENING.md](https://github.com/ymchen/skills/blob/main/skills/engineering/codebase-design/DEEPENING.md) 把候选对象的依赖分为四类（in-process、local-substitutable、remote-but-owned、true-external），因为类别决定你如何在 seam 上测试深化后的模块。[DESIGN-IT-TWICE.md](https://github.com/ymchen/skills/blob/main/skills/engineering/codebase-design/DESIGN-IT-TWICE.md) 启动并行的 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent)，为同一个模块产出三种或更多截然不同的接口，然后按深度、局部性和 seam 的位置进行比较。

## 常见问题

**在 TypeScript 里究竟要怎么构建深模块？**

这是关于这个 skill 问得最多的问题，而 skill 并没有回答它。它定义了深模块*是*什么，却没说如何阻止一个误入的 import 越过接口。[Issue #458](https://github.com/mattpocock/skills/issues/458) 说得很直白：“假设我们对接口很满意，它隐藏了细节等等。但我们怎么强制这一点？我认为如果没有 lint 或明确的护栏，人类和 LLM 都会随着时间把它弄得一团糟。”那个帖子里的答案给出三种选择：把它包在一个类或 IIFE 里，并接受类变得无比庞大；把它做成 monorepo 里的一个 package，并接受 monorepo 工具链；或者用一个像 [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) 的 linter 禁止绕过接口的 import。在这些机制里，Effect 最好，dependency-cruiser 次之。仓库的 `in-progress/` 目录里有一个 `setup-ts-deep-modules` skill，规定 `src/packages/<name>/index.ts` 的约定，但它是 beta 渠道的 skill，没有文档页，也不带任何 lint 规则。

**我把一个 session 指向它，它烧掉了 100k [token](https://www.aihero.dev/ai-coding-dictionary/token)，重新设计了我从没要求过的东西。**

这是一个已知问题，登记为 [issue #449](https://github.com/mattpocock/skills/issues/449)。这个 skill 是 model-invoked 的，并把自己描述为词汇表，但其中没有任何东西能硬性阻止 agent 把它当成可运行的流程。有人让它“在 /codebase-design 里继续并推动未决的决定”，这个 agent 就挑了 skill 里最接近流程的那部分：`DESIGN-IT-TWICE.md` 里的并行 subagent。它重新探索了前一个 session 已经梳理过的代码，并工作了很久才提出任何问题。这个 skill 没有 driver skill 具备的任何护栏（检查点、一次一个问题、不自动推进），因为它是一份参考。变通办法是调用一个 driver skill（`/grill-with-docs`、`/improve-codebase-architecture` 或 `/tdd`），然后把 `codebase-design` 当作它的词汇。这个 issue 仍然开着。

**`design-an-interface` 去哪了？有没有 `/interface-design` 这个 skill？**

这个 skill 取代了 `design-an-interface`，并接管了它的内容。没有东西缺失。它的“design it twice”技巧（并行 subagent 产出截然不同的设计，来自 Ousterhout）作为 `DESIGN-IT-TWICE.md` 随这里提供。另外，有几个人要求为深模块/薄接口理念做一个专门的 `/interface-design` skill；这个 skill 已经涵盖该理念，也没有计划做单独的 skill。如果你是因为这两个名字之一找来的，这一页就是你要找的。

**这不就是一套文件结构约定，比如文件夹、barrel 文件、feature 切片吗？**

不是。人们已经多次反驳过这一点，skill 也没有改变。[Issue #95](https://github.com/mattpocock/skills/issues/95) 提出把形式化的分形树文件结构作为深模块的具体实现；回复说两者相互独立：“深模块关乎接口的设计以及通过严格接口访问，不管文件系统长什么样。用这种方式完全可能得到浅模块。” #458 里也提过同样的事：“我觉得你可能把模块的概念和文件系统绑得太紧了。文件系统当然可以是模块形状的有用提示，但构建深模块不必使用文件系统。”术语表刻意把**模块**定义为不限定尺度。

**`tdd` 真的用这套词汇吗？**

现在是的，但很长一段时间它并不是。v1.0 从 `tdd` 中移除了内联的深模块说明，改用这个共享 skill，但没人加上替代它们的指引，于是 `tdd` 自己定义了“seam”，什么也没有引用。现在 `tdd` 里有了指引，当悬而未决的问题是接口的形状而不是测试时，agent 会跟着它走。`tdd` 仍然拥有作为你*测试*边界的“seam”；这个 skill 拥有其背后的模块形状。

**design-it-twice 这个模式在 Claude Code 之外能用吗？**

不顺利。`DESIGN-IT-TWICE.md` 说“使用 Agent 工具并行启动 3 个以上 subagent”，而“Agent”是 Claude Code 的一个 [tool](https://www.aihero.dev/ai-coding-dictionary/tool) 的名字。仓库还为其他 [harness](https://www.aihero.dev/ai-coding-dictionary/harness)（包括 Codex）提供元数据，而那些 harness 可能没有这个名称的工具。所以并行设计阶段的可移植性，比 skill 的元数据所暗示的要差。[Issue #564](https://github.com/mattpocock/skills/issues/564) 在跟进这件事，目前仍然开着。

**我可以往术语表里添加自己的概念吗，比如 connascence、module secrets、[progressive disclosure](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure)？**

有人提过这些。[Issue #180](https://github.com/mattpocock/skills/issues/180) 把 Parnas 的 module secrets 和 Page-Jones 的 connascence 加为命名层，用来描述*什么*在跨 seam 泄漏，并附上可用的 diff；[issue #303](https://github.com/mattpocock/skills/issues/303) 提议在实现内部使用 progressive disclosure，让一个在公共接口上足够深的模块内部也有结构。两者都还开着，未合并。随附的术语表刻意保持精简，skill 自己也给出了理由：一致的语言才是全部意义，一个没人一致使用的术语比没有术语更糟。

## 它正常工作的标志

- 设计对话不再冒出 “component”“service”“boundary” 这些词，开始说 “module”“interface”“seam”。
- 有人能指着一个提议的抽取，直接说它是否通过删除测试，而不含糊其辞。
- 一个提议的 seam 会给出第二个被点名的适配器，而不只是第一个。
- 对接口的讨论涵盖不变量、顺序和错误模式，而不只是类型签名。
- 调用它不会启动一个 session。如果 agent 仅仅凭 `/codebase-design` 就开始读文件并提议重构，它就把这份参考误当成了 driver。

## 它在整体中的位置

`codebase-design` 是一个**随时可用的独立 skill**，也是工程类 skill 之下的词汇层，而不是任何链条中的一步。它最近的邻居是 [domain-modeling](https://aihero.dev/skills-domain-modeling)：面向*问题域*用词的平行参考，而不是模块的形状。两者通常需要一起用，因为要起好一个深模块的名字，两者都不可少。[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 是另一个：它调查代码库，寻找可以深化的候选，并把每一个候选都用这份术语表写出来，所以它找到模块，你再按这个 skill 的词来设计。当你不确定哪个 skill 或流程合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
