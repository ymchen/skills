## 它做什么

`tdd` 以测试先行的方式构建功能或修复 bug：先写一个失败测试，再写刚好让它通过的代码，然后处理下一个行为。它承载着一套标准，让这个循环产出值得保留的测试：什么是好测试、测试放在哪里、mock 是用来做什么的，以及让整个测试套件一文不值的三种反模式。

未经你同意，它不会在任何 seam 上写测试。在第一个测试出现之前，它会说出自己打算在哪些公共边界上测试，然后停下来等你确认。测试精力是有限的，这一步把它花在关键路径上，而不是花在每个边缘情况上。`tdd` 还是一个 **reference**，而不是驱动者。它包含这个循环的规则，而别的东西（你，或者 [implement](https://aihero.dev/skills-implement)）会运行 [session](https://www.aihero.dev/ai-coding-dictionary/session) 来应用这些规则。

## 何时使用

输入 `/tdd`；任务合适时，[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 也会自动使用它：以测试先行构建功能或修复 bug，或者当你说出「red-green-refactor」时。

当你有一个要构建的具体行为（有输入，也有可观察的输出），并且你想要能经受 refactor 的测试时，就用它。

| 你的处境 | 去哪里 |
| --- | --- |
| 行为有明确的输入和输出（业务逻辑、请求/响应契约、转换、校验） | `tdd` |
| 行为还没有敲定 | [to-spec](https://aihero.dev/skills-to-spec)，它也会在写任何代码之前先约定测试 seam |
| 问题其实是接口的形状，而不是测试 | [codebase-design](https://aihero.dev/skills-codebase-design) |
| 你已经有 [spec](https://www.aihero.dev/ai-coding-dictionary/spec) 或 [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)，想让整个构建都由它替你跑 | [implement](https://aihero.dev/skills-implement)，它按 ticket 驱动 `tdd` |
| 配置、接线、胶水、类型注解、直白的 CRUD 委托 | 这里没有哪个很合适；见下面的开放缺口 |

最后一行是一个真实的缺口。这个 skill 决定 seam 放在*哪里*，但其中没有任何东西决定一项改动*是否*值得走这个循环。如果你拿一项没有独立事实来源可供断言的改动去跑它，得到的测试只是在复述实现。这正是这个 skill 警告过的同义反复（tautological）反模式，只不过是从另一个方向达到的。这是 [issue #746](https://github.com/mattpocock/skills/issues/746)，目前仍然开放。在它关闭之前，这个判断要你自己做，或者把规则写进你的 `CLAUDE.md`。

## 前置条件

[codebase-design](https://aihero.dev/skills-codebase-design) 需要安装。`tdd` 过去自带深模块和接口设计的说明；v1.0 为了共用的 skill 把它们删掉了，`tdd` 现在使用的就是它的接口设计词汇。没有别的了；这个 skill 是 [stateless](https://www.aihero.dev/ai-coding-dictionary/stateless) 的，不写自己的文件。

## 循环，以及它运行的 seam

这个 skill 建立在三个术语之上。

**Red-green。** 写失败测试，然后只写刚好让它通过的代码。不要为下下个测试写代码。没有 refactor 阶段。这个 skill 在 2026 年 6 月把它去掉了，因为 agent 几乎从不执行它，而且 review 和实现分成不同的 session 效果更好。重构归 [code-review](https://aihero.dev/skills-code-review)。

**垂直切片。** 在一个 seam 上写一个测试，然后写最小实现，再重复。第一个循环是一颗 **tracer bullet**，它端到端地证明一条路径。相反的做法是水平切片：先写所有测试，再写所有代码。批量写下的测试验证的是*想象中*的行为。它们检查的是事物的形状，而不是用户实际会做的事，并且在你还理解实现之前就把你绑到了某种测试结构上。

**预先约定的 seam。** seam 是你在不伸手探入内部的情况下观察行为的公共边界。这条规则没有例外。不在未经确认的 seam 上写测试。在完整链条里，seam 是更早在 [to-spec](https://aihero.dev/skills-to-spec) 阶段约定好的：「`/tdd` 被要求只在预先约定的测试 seam 上工作，`/code-review` 检查是否只用了约定好的测试 seam。」单独调用时，`tdd` 会直接问你。

它被写成这样，是为了防止三种反模式：

| 反模式 | 怎么看出来 |
| --- | --- |
| 实现耦合 | 你重命名一个内部函数时测试就失败，哪怕行为并没有变。mock 内部协作者、断言调用次数、用数据库查询代替接口来验证。 |
| 同义反复 | 期望值是以代码的计算方式算出来的，所以测试从构造上就必然通过。期望值必须来自别处：一个已知正确的字面量、一个算过的例子、spec。 |
| 水平切片 | 在任何实现之前就落下一整批测试。 |

Mock 只用于系统边界：外部 API、时间、随机性，有时是文件系统或数据库。绝不要 mock 你自己的模块。

## 常见问题

**为什么它不做 refactor？描述里写的是「red-green-refactor」。**

因为 refactor 这一步被去掉了，而描述没有改。去掉它是有意的。agent 几乎从不做这一步，而且把实现和 review 分到不同的 session 里效果更好。按书本算，结果还叫不叫 TDD，没那么重要；重要的是这个循环能不能产出更好的代码。触发短语和正文之间的不一致已登记为 [issue #589](https://github.com/mattpocock/skills/issues/589)，目前仍然开放，所以「red-green-refactor」仍然是一句能触发这个 skill 的话。你得到的是 red-green，重构在 [code-review](https://aihero.dev/skills-code-review) 里。

**它让我选一个测试 seam，我完全不知道该怎么选。**

这是关于这个 skill 被报告最多的摩擦（[issue #607](https://github.com/mattpocock/skills/issues/607)）。提示里只按名字列出候选 seam，对每一个能抓住什么、会漏掉什么只字不提，所以你只能在几个标签之间做选择。目前还没有发布修复。实用的变通办法是在回答之前先问 agent 权衡取舍：组件级 seam 会漏掉什么而集成 seam 能抓住，以及它要慢多少。这也是为什么链条要在 `to-spec` 阶段提前约定 seam，在那里你看到的是整个功能，而不只是一条提示。

**它在测试之前就写了实现，尽管 skill 说的是先 red。**

这确实会发生。一位用户就这一点追问了 [model](https://www.aihero.dev/ai-coding-dictionary/model)，得到了一个出奇坦诚的回答：「我知道 skill 里写着『一次一个测试，看着它以正确的理由失败』。我读过。我只是习惯性地用了我平时的做法。」这个 skill 接受这一点。没有任何指令能让 agent 百分之百遵守，而更严格的措辞会限制 agent 的创造力，收益却很小。即使 agent 不严格遵守，这个循环也值得跑，因为总体结果仍然更好。如果对某个特定的切片来说严格遵守很重要，那就盯着运行过程，而不是指望 skill 去强制它。

**它应该先写浏览器测试或端到端测试吗？**

通常不应该，而这个 skill 也不会阻止它。一位用户报告说，agent 先写了一个 Playwright 测试，然后花很长时间反复重跑，最后断定是*测试*本身坏了，其实那个功能还不存在。浏览器测试太慢，red-green 反馈循环就不再划算。在你的仓库的 `CLAUDE.md` 里写明：浏览器测试要等行为能工作之后再做。

**`/tdd` 能取代 `/implement`，或者课程里的 `/do-work` 吗？**

不能。`/tdd` 记录的是方法论；`/implement` 是一个简单的 work→feedback→commit 循环，是 `/do-work` 的直接替代。课程里单个的 `/do-work` 步骤现在拆成了 `/implement`、`/tdd` 和 `/code-review`。如果你问的是针对一个 ticket 该跑哪一个，答案几乎总是 `/implement`。

**深模块和接口设计的指引去哪儿了？**

在 v1.0 移进了 [codebase-design](https://aihero.dev/skills-codebase-design)，并做了泛化，让好几个 skill 共用一套词汇。`refactoring.md` 也同时离开了；重构现在是 [code-review](https://aihero.dev/skills-code-review) 的职责，那个 skill 带着 Fowler 的坏味道基线。

**它知道我其他的 ticket 吗？**

不知道。针对一个 ticket 运行时，它可能提出属于兄弟 ticket 的工作，因为它看不到 issue 图的其余部分（[issue #129](https://github.com/mattpocock/skills/issues/129)）。这不是 `tdd` 的职责。把 spec 和 ticket 一起传进去会有帮助；一开始就把 ticket 的粒度定对，帮助更大。

## 它正常工作的标志

- 在任何测试文件存在之前，它就停下来，说出打算在哪些 seam 上测试，然后等待。
- 出现一个测试，变红，得到刚好够通过的代码，然后才出现下一个测试；而不是先来一批测试，再来一批代码。
- 测试名称读起来是能力（「user can checkout with valid cart」），而不是内部细节（「checkout calls paymentService.process」）。
- 断言里的期望值是可以追溯到 spec 的字面量，而不是用代码的计算方式重新算出来的值。
- 重命名一个内部函数不会让测试套件里的任何东西失败。
- Mock 只出现在外部边界（支付 API、时钟），绝不会围着你自己的模块。

## 它在整体中的位置

`tdd` 运行在主链的构建步骤内部；它自己不是单独的一步：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

[to-spec](https://aihero.dev/skills-to-spec) 事先约定测试 seam，[implement](https://aihero.dev/skills-implement) 按 ticket 驱动 `tdd`，[code-review](https://aihero.dev/skills-code-review) 事后检查是否只用了约定好的 seam，并接手 `tdd` 不再做的重构。它的另一个邻居是 [codebase-design](https://aihero.dev/skills-codebase-design)，即 `tdd` 使用的 seam 和深模块词汇的共享来源。你也可以在需要时单独使用它：只要有一个要构建的具体行为，而没有完整的 spec 在起作用。当你拿不准哪个 skill 适合你的处境时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
