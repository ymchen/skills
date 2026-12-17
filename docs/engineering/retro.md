## 它做什么

`retro` 回看一次 coding [session](https://www.aihero.dev/ai-coding-dictionary/session) 并为 agent 的 **[environment](https://www.aihero.dev/ai-coding-dictionary/environment)** 提出改进建议，让下一次运行更顺利。它读取这次 session 自己的记录（默认是当前的 session，也可以是你在 session 日志里指向的那一个）。它找出 agent 遇到困难的那些时刻，给你一份候选修复的清单，最严重的排在最前面。

它改的是环境，不是代码。比如 agent 交付出去的 bug、它花了二十次 [tool calls](https://www.aihero.dev/ai-coding-dictionary/tool-call) 才找到的文件，或者 reviewer 漏掉的一条规则。`retro` 不直接修复其中任何一个。它问的是仓库里是什么让这些发生，并提议下次能防止它们的检查、指针或标准。而且它也只是提议。在你选中一个候选之前，什么都不会变。

## 何时使用

你要输入 `/retro` 来调用它，agent 不会自己主动用它。

在一次比本该的更艰难的 session 结束时用它。比如，agent 找某样东西找了太久，犯了一个工具本来能抓到的错误，或者需要它拿不到的信息。顺利的 session 没什么可教的，发现都来自困难的 session。如果你想给这次 session 产出的代码一个评判，改用 [code-review](https://aihero.dev/skills-code-review) 吧。

## 发现会落到哪里

每个候选属于一个类别，类别决定修复放到哪里：

| 会话里出了什么问题 | 怎么修 |
| --- | --- |
| agent 花了很长时间才找到一个文件或事实 | 从它已经会读的文件出发的一条 **navigation pointer** |
| 它犯了一个本可以被工具抓到的错误 | 一项 **[automated check](https://www.aihero.dev/ai-coding-dictionary/automated-check)**：lint 规则、类型、测试、pre-commit hook、CI job |
| reviewer 漏掉了一个需要判断的失误 | 在 `CODING_STANDARDS.md` 里给 reviewer agent 的一条规则 |
| `AGENTS.md` 或 `CLAUDE.md` 很大 | 把其中的 steering 移出去，放进标准或检查里 |
| 一次 tool call 对它所返回的东西来说太贵了 | 精简这个工具，或者换掉它 |
| 一个 steering 文件里全是毫无作用的行 | 删掉那些 **no-ops** |
| agent 需要它够不到的信息 | 拓宽它的访问：把 dev server 日志 tee 到一个文件里，给某个服务只读访问 |

核心的想法是：标准属于 **reviewer**，不属于实现者。实现 agent 承受最大的上下文压力，因为它要探索、写代码、调试失败。审查 agent 只拿到一个 diff，没有别的。所以新规则要放在有空间使用它的地方，也就是 review。它永远不会放进 [AGENTS.md](https://www.aihero.dev/ai-coding-dictionary/agents-md)，因为那个文件会加载进每个 session 的 [context window](https://www.aihero.dev/ai-coding-dictionary/context-window)，不管相不相关。

在 `retro` 写下任何规则之前，它会先给违规分类。**机械性**违规（被禁用的 API、一种 import 形式、一条文件位置规则）会得到确定性的检查，因为检查可以失败，而标准文件里的一句话不能。只有真正的判断类问题，也就是没有 linter 能强制执行的，才写成文字。如果仓库完全没有护栏（没有 pre-commit hook，也没有运行 lint、typecheck 和 tests 的 CI job），`retro` 会把这一点本身作为一条发现报告出来。

## 常见问题

**它会自己写 lint 规则，还是等你点头？我能把它接到每一次 session 之后运行吗？**

它会等。`retro` 只负责提议。在你选中一个候选之前什么都不会变，所以它不会手动改任何东西，也不会自动安装 hook。这是有意为之。有一位用户在“被自动 hook 挡住了好的改动”坑过之后，就明确要求这样。要判断什么值得成为一条永久的检查，需要人来拿主意，所以这个 skill 保持 [human-in-the-loop](https://www.aihero.dev/ai-coding-dictionary/human-in-the-loop) 和 user-invoked。有些用户确实会在每次实现运行之后跑它。但顺利的 session 没什么可教的，所以每次 session 之后都跑，多半只会产出谁也不需要的规则。没有 dry-run 模式。提议的检查和其他代码一样是代码，所以在让它挡住 merge 之前，先拿它对照仓库试一遍。

**这样 lint 规则不会越堆越多吗？它会建议删掉某一条吗？**

部分会，这是它最薄弱的地方。它能删掉文字：steering 文件里的 no-ops，以及 `AGENTS.md` 或 `CLAUDE.md` 里本该放进标准或检查的 steering。当这些文件很大时，它会把这些标出来删除。它是拿它读到的那一次 session 来评判的，所以把每条都当作删除测试的候选，而不是定论。它不会审计它上个月提议的 lint 规则、hook 或 CI job。它只看到一次 session，所以没法告诉你某条规则现在触发得太频繁，或者它背后的 bug 已经没了。你还是得自己修剪检查。一条在好代码上不停触发的规则，就是该删掉它的信号。

**它不会为了填满分类而编出泛泛的建议吗？**

这是对它最有力的批评。一位用户发现，“工作一结束，AI 往往会忘记 session 中段的那些挣扎，然后编造一些泛泛的建议来满足 retro 的各个类别。”每个候选都必须来自 session 自己的记录，所以建议是针对那次 session 的。这既有好处也有代价。它很少编出无关的东西，但可能对这一次 session 涉及的内容赋予过大的权重。任何你追溯不到某个具体时刻的候选，都丢掉。严重程度的顺序也当作初稿，因为一个安静而代价高昂的错误，可能排在一个响亮而廉价的错误后面。

**我的 session 很长。现在就运行，还是开一个新的？**

默认情况下它审查当前的 session。那是最理想的情况，因为那些挣扎还在上下文窗口里。如果 session 已经走出了 [smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)，就先 [clear](https://www.aihero.dev/ai-coding-dictionary/clearing) 它，然后用一个新的 `/retro` 指向 session 日志里的上一个 session。

**agent 老是犯同一个错误。我该往 `CLAUDE.md` 里加一行吗？**

通常不该，`retro` 对这件事的反对比对其他任何事都多。`CLAUDE.md` 里的一行会加载进每个 session，降低文件里其他所有内容的权重，还会随着代码变化而过时。如果这个错误是机械性的，修法是让一项检查失败。如果它是需要判断的决定，就写进 reviewer 读的 coding standards。`AGENTS.md` 和 `CLAUDE.md` 就是用来放导航指针的，别的几乎不放。同样的道理，`retro` 不是一套 [memory system](https://www.aihero.dev/ai-coding-dictionary/memory-system)。它不存储发生过什么。它改变环境，让这个错误不能再发生。

**我的配置提到了 `CODING_STANDARDS.md`，但我并没有这个文件。它从哪来？**

没有哪个 skill 自带这个文件。第一次某次 session 为 reviewer 找到一条需要判断的规则时，`retro` 会提议创建它。你接受之后，[code-review](https://aihero.dev/skills-code-review) 就会读它。你已有的其他标准文档，比如 `CONTRIBUTING.md`，也一样适用。

**它和 `improve-codebase-architecture` 有什么不同？**

输入不同。[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 只需要代码，寻找的是对代码的结构性改进。`retro` 需要的是 session 历史，改进的是 agent 工作所处的环境，而不是代码。两者都用；谁也不能替代谁。

## 它正常工作的标志

- 每个候选都指向 session 里的某个具体时刻，而不是一条泛泛的最佳实践。
- 重复的错误变成会失败的检查，你的 `AGENTS.md` 随时间变短，而不是变长。
- 如果某个检查已经存在但没接上，发现就是把它接上，而不是提议新建一个。
- 下一次做同一类任务的 session 能更快找到它需要的东西。

## 它在整体中的位置

`retro` 是主链条的最后一步，在这里你回顾整条链走得怎么样：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

在一次值得学习的构建之后运行它，在同一个 session 里，或者指向那次 session 的日志。顺利的构建之后可以跳过它。

- [code-review](https://aihero.dev/skills-code-review) 是 `retro` 最常调校的 reviewer agent。新的 coding standards 放进它的 Standards 轴读取的地方。
- [writing-for-agents](https://aihero.dev/skills-writing-for-agents) 为 `retro` 提议的每个 steering 文件和 skill 定下写作风格，`retro` 在开始之前会加载它。

[ask-matt](https://aihero.dev/skills-ask-matt) 在你拿不准这种情况需要哪个 skill 时，在整套 skill 之间为你指路。
