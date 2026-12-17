## 它做什么

`research` 通过阅读对答案负责的来源来回答一个问题，然后在仓库里留下一份带引用的 Markdown 文件。它只依据**[一手来源](https://www.aihero.dev/ai-coding-dictionary/primary-source)**工作：官方文档、源代码、规范、第一方 API。它把每一条说法追到负责它的来源，所以当 API 自己的文档可以访问时，它不会重复某篇博客对 API 的说法。

它不会在对话里回答你。产出是一个文件，写在仓库已经放这类笔记的地方，每条说法上都带一个链接。你得到的是一份可以回应、可以交给另一个 agent、也可以扔掉的文件，而不是一个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 结束就消失的答案。

## 何时使用

输入 `/research`，或当一项任务变成阅读的跑腿活时，[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 会自动使用它。

当下一步是*从工作目录之外查清一件事*（某个第三方 API 的行为、某份规范怎么说、某个版本说法是否成立），而你不愿意让自己的主线停下来做阅读时，就用它。你需要的东西决定用哪个 skill：

| 你需要什么 | 使用 |
| --- | --- |
| 一个决定正在等待的外部事实 | `research` |
| 通过访谈和你*一起*做出的决定 | [grilling](https://aihero.dev/skills-grilling) |
| 要写进 `GLOSSARY.md` 和 ADR 的持久架构决定 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |
| 想弄清一种做法在你的代码库里是否行得通 | [prototype](https://aihero.dev/skills-prototype) |
| 大到一次 session 装不下的计划 | [wayfinder](https://aihero.dev/skills-wayfinder) |

`research` 与 `grill-with-docs` 的分界线是**拿回来的东西的保质期**。research 产出的是短命的事实，例如这个库的认证机制截至本周是什么样。ADR 记录的是你长期保留的一个决定。如果你产出的是一个决定而不是一个事实，你是在 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling)，而不是在 research。

## 委派的跑腿活

阅读以**后台 agent** 的方式运行。你可以继续工作，它去把每条说法追到一手来源、写一份 Markdown 文件，然后回来报告。research 是你委派出去的跑腿活，不是外包出去的思考。你得到一份可以用来盘问、规划或设计的文档，决定仍然由你来做。

没有任何东西阻止这个后台 agent 再生成自己的后台 agent。这是这个 skill 记录得最充分的问题。

文件放在哪里由仓库决定，不是由 skill 决定。它遵循现有的笔记约定。如果没有约定，它会选一个合适的地方并告诉你。每次运行写一个文件。

## 常见问题

**它又生成了一个 research agent。这正常吗？**

不正常。这是一个未修复的 bug，[issue #530](https://github.com/mattpocock/skills/issues/530)。这个 skill 让它的调用者启动一个后台 agent，但没有限定 agent 的类型。于是调用者生成了一个 `general-purpose` agent，它拥有 `Agent` 工具和同样的指令，于是又把指令执行了一遍。一位报告者测算，在一次研究任务里，三个相互重叠的运行花了大约 450k [tokens](https://www.aihero.dev/ai-coding-dictionary/token)，重复的那个在半小时后才结束，用户在界面上看不到。这种情况在 Claude Code 之外也会发生。用户确认在 Codex 搭配 GPT-5.6-sol 时也有同样的嵌套。没有已发布的修复。用户给自己的安装副本打了一个补丁，加一句告诉已经是 [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) 的 agent 自己去干活。这有帮助，但只是指令，不是结构性的修复。调用这个 skill 之后，盯着后台任务列表，把重复的那个停掉。

反过来的失败也会发生。如果你自己的全局指令禁止 agent 再把工作委派出去，后台 agent 会拒绝这项任务，然后 skill 什么都不做，也不告诉你。

**文件应该放在哪里，我要不要提交它？**

这个 skill 把文件放在仓库已有笔记的地方，此外没有别的意见。社区的看法大体上已有定论：留 ADR，不留 research 文件。一个 Discord 讨论串把这个问题说得最清楚：“ADR 可以。其余的在完成后归档或删除。否则它会变成工作的残渣，如果你已经偏离了 spec/research，还会毒害以后的仓库阅读。” 一份 research 文件记录的是写它那天为真的事，所以过时的比没有还糟。总的来说，这些文件不该进 git，也没有标准的存放位置。人们改用 Obsidian、单独的知识仓库，或者 issue tracker。

**什么算“高可信”的一手来源，由谁来决定？**

由 [model](https://www.aihero.dev/ai-coding-dictionary/model) 决定。这个 skill 列出了符合条件的一手来源的*种类*（官方文档、源代码、规范、第一方 API），没有白名单，没有域名门槛，也没有核验环节。这是这个 skill 最初被提出时最响亮的反对意见，而至今没有人在公开场合回答它：“五个 research subagent 指向垃圾，只会让你更快拿到五个自信的错误答案。你如何把关什么算高可信来源？” 你唯一的保护是每条说法上的引用。去追其中两三条。如果它们落在关于某件事的摘要上而不是那件事本身，这次运行就算失败了。

**后来的 session 会复用先前运行找到的东西吗？**

不会。没有任何东西会自动加载过去的 research 文件。文件会留在仓库里，直到有人或某个 skill 指向它。这是对早期设计最有力的质疑：“价值在于 Markdown 变成 agent 之后会重读的上下文，而不是抓取本身。一份写完就死的文件，不过是花哨的搜索。” 已发布的 skill 没有解决这一点。实际上，只有你自己把它喂给下一步时，这个文件才有用：把它附到 spec 上，引用进一场 grilling session，或者让一个 [ticket](https://www.aihero.dev/ai-coding-dictionary/ticket) 指向它。

**为什么不直接让 agent 去读文档？**

可以，而且一句说到点上的两行 prompt 正是这个 skill 取代的做法。这个 skill 给你两样 prompt 给不了的东西。它在后台运行，你 session 的 [context](https://www.aihero.dev/ai-coding-dictionary/context) 保持干净。而且一手来源的约束和带引用的文件产出每次都是一样的，而不是取决于你怎么措辞这个 prompt。和一个 [harness](https://www.aihero.dev/ai-coding-dictionary/harness) 自带的 deep-research 模式相比，差别在于那份文件和一手来源的规则，而不是搜索。如果在一个小问题上，两行 prompt 就能拿到你需要的，就用两行 prompt。

**它什么时候停止阅读？**

这个 skill 没有停止标准。它表现为两种看起来相反、其实同因的抱怨：有的 agent 钻得太深，有的 agent 广泛覆盖了主题却漏掉那个真正要紧的细节。一位实践者的说法是：“deep-research skill 有时候太深了。而且叫 agent 去做 research，通常结果就是漏掉关键细节。” 你得自己设定范围。一个狭窄、可回答的问题（一个 API、一种行为、一个版本说法）会比“research X”好得多。

**`/wayfinder` 创建了 research 任务。那些要我自己解决吗？**

不用，它现在会替你发起。在 v1.1 以来未发布的改动里，一个 charting session 会为每个 research 任务生成一个 `/research` subagent，并并行运行它们。每个 subagent 把发现记在一个一次性的 `research/<name>` branch 上，并从任务处带一个 [context pointer](https://www.aihero.dev/ai-coding-dictionary/context-pointer) 过去。research 任务是 wayfinder 的“每个 session 一个任务”规则的唯一例外，因为它们是 [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) 的：没有东西在等你。一个已知问题：之后删除这个 branch 会弄坏任务里的 context pointer。

## 它正常工作的标志

- 你自己的 session 继续往前走。如果你正坐在那儿看它读，说明委派没有发生。
- 恰好出现一个新的后台任务。出现第二个名字几乎相同的，就是嵌套 bug。
- 恰好出现一个新的 Markdown 文件，就在仓库已经用来放笔记的文件夹里，agent 会告诉你路径。
- 里面的每一条说法都带有链接，随便挑两条跟下去，会落到官方文档、规范或源文件本身，而不是某人的转述。
- 只看这份文件就能做出你之前卡住的那个决定，不用自己再回去查来源。

## 它在整体中的位置

`research` 是一个随时可用的独立 skill。它给思考类的 skill 提供原料，不是构建链上的一步。你把它的文件*带进*流程里。[grilling](https://aihero.dev/skills-grilling) 和 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 在手上已有事实时能问出更锋利的问题，[to-spec](https://aihero.dev/skills-to-spec) 可以对着它做综合。[wayfinder](https://aihero.dev/skills-wayfinder) 是唯一直接调用它的 skill。它用 `/research` subagent 解决地图上的每个 research 任务。要了解整张地图，见 [ask-matt](https://aihero.dev/skills-ask-matt)。
