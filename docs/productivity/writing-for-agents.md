## 它做什么

`writing-for-agents` 是写面向 agent 的文档的参考：一个 skill、一份 `AGENTS.md` 或 `CLAUDE.md`、一份 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)、一段运行时 prompt、一份 README，以及任何 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 会读的文档。格式不同，但写法相同。同一套杠杆让每一份都变得可预测，于是 agent 每次运行都遵循同样的*过程*（不一定产出同样的结果）。

它默认的修法是删除，不是解释。让一个 agent 给另一个 agent 写指令，它会把大部分文字花在解释[模型](https://www.aihero.dev/ai-coding-dictionary/model)已经知道的东西上。那些句子每一句都是 **no-op**：它消耗[上下文](https://www.aihero.dev/ai-coding-dictionary/context)，却不改变任何行为。这份参考帮你找出它们，所以对一份你已有的文档和对一张白纸同样有用。

在 v1.1 之前，它叫 `writing-great-skills`。新名字符合它一直以来的样子。它几乎没有什么是 skill 专属的。只有 skill 才有的机制（frontmatter、选 model-invoked 还是 user-invoked、router skills）放在一个链接的 `SKILL-MECHANICS.md` 里，只有你面前的文档是 skill 时才读它。

## 何时使用

输入 `/writing-for-agents`，或者当你在创建或编辑一个 skill，或修改 `AGENTS.md` 或 `CLAUDE.md` 时，agent 会自己使用它。

对于 agent 会读的其余一切，你要手动使用它：你的 docs、spec 和[任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)、系统 prompt 和 [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) prompt。检验只有一问：agent 会读这个吗？agent 怎么拿到这份文档不重要：pointer 点名它、有人把它粘过去，或者它就在仓库里。要弄清楚一个代码库里有什么，用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)。这份参考控制的是文档读起来怎么样，不是它知道什么。

## 两种负载

核心思想是每份文档和每个 pointer 都要花掉的两笔预算：

- **上下文负载**：始终加载的材料对 agent 窗口的成本：一行 `AGENTS.md`、一段 skill description、任何每一[轮次](https://www.aihero.dev/ai-coding-dictionary/turn)都待在上下文里的东西，不管它是否触发。
- **认知负载**：记住有哪些文档、什么时候该用哪一份对你来说的成本。你就是索引。不要试图最小化这笔成本，因为它是人类能动性的代价。

一旦你用这两种负载来思考，大多数写作决策（拆或不拆、内联或披露、用 pointer 还是推出去）就都变成同一笔交易在不同位置上的权衡。

## 杠杆

- **[上下文指针](https://www.aihero.dev/ai-coding-dictionary/context-pointer)**：留在上下文里的那个引用，它点名上下文之外的材料，并写明什么时候去取它。一段 skill description 和 `AGENTS.md` 里点名一份文档的一行是同一回事。指针的*措辞*，不是它的目标，决定 agent 多可靠地遵循它。
- **信息层级**：从文件内步骤，到文件内参考，再到 pointer 背后披露的参考，这条阶梯。**[渐进式披露](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure)** 就是把材料沿这条阶梯往下移，让顶层保持易读。
- **完成标准**：每一步的完成条件有多清楚、要求多高，以及这种要求带来的 **legwork**。它们是防**过早完成**的防线。
- **leading word**：一个已经在模型预训练里的凝练概念（*tight*、*red*、*tracer bullet*），agent 运行文档时用它来思考。它在两个地方起作用。在正文里，它引导执行；在 pointer 里，它触发调用。
- **修剪**：单一事实来源、相关性，以及逐句应用的 no-op 检验，用来对付**重复**、**沉积**和**蔓延**。

## 常见问题

**`/writing-great-skills` 去哪了？**
就是这个 skill，在 v1.1 改了名。改名之前很久，用户就把它用在 `AGENTS.md`、docs、spec、ticket 和运行时 prompt 上了。结构、leading word 和修剪适用于任何 agent 会读的文本。没有别名。用新名字重新安装。

**“为 agent 写作”：所以是 agent 来写吗？**
反过来。你是作者，agent 是读者。难就难在这里。你写给一个已经读过所有东西的读者，所以解释是浪费，精确才是全部的工作。

**我不能直接让 agent 帮我写吗？**
可以，它会写出一堆啰嗦的东西。没人管的话，模型会解释自己已经知道的东西，也不会自己去应用 no-op 检验，或者主动去找一个 leading word。用这份参考来审阅草稿。它的大部分价值就来自那一轮审阅。

**我让 agent 精简文档，它把功能砍掉了。**
被要求“精简”的 agent 会以长度为优化目标，因为长度是它能看见的东西。no-op 检验检查的是行为，不是文风：删掉那一行，问 agent 的行为有没有变。当一句话不通过时，把整句删掉，而不是从中删词，并且通过跑一遍文档来解决分歧，而不是靠争论。

**我怎么知道它改好了？**
当它管用，并且你再也找不到重复、沉积或 no-op 时。没有自动化评估。检查的办法是手动跑这份文档，并用失败模式的词汇来诊断问题。当一份文档表现不对时，同一套词汇也帮你修好它：先说出失败模式的名称，然后再修它。

**这个应该放在 `CLAUDE.md` 里还是别处？**
问自己想付哪一种负载。`CLAUDE.md` 会无条件加载进每一个 [session](https://www.aihero.dev/ai-coding-dictionary/session)。pointer 背后的材料只花 pointer 自己那一行的成本，直到它触发。十次里只有一次用得上的东西，会在另外九次里付出上下文负载。

**每次换新模型，我都要重写文档吗？**
大多不用，而且过度拟合到一个模型会带来它自己的问题。为新模型更新通常只是再过一遍 no-op，而不是重写。

**我的 skill 只在我当时做的那个任务上管用。**
常见的方法（做一遍工作，然后让 agent 把它写成 skill）和那一次运行贴得太近，例子也会过于具体。把这次运行留作证据，然后有意识地泛化：去掉属于那个仓库、那些文件的东西，按这一类任务来写。

**英语不是我的母语。我会失去 leading word 的优势吗？**
不会。找出那个用最少的 [token](https://www.aihero.dev/ai-coding-dictionary/token) 装进最多行为的词，是这份参考替你做的活。

## 它正常工作的标志

- 文档越改越好，也越来越短，你会惊讶剩下这么点。
- 你能指出一个 leading word，看到它在不止一处改变了 agent 的行为。
- 没有任何东西被说两遍，不管以什么形式。重复是文档从未被检验过的最可靠标志。
- 只有一个分支才需要的参考，放在 pointer 后面，而不是主文件里。

## 它在整体中的位置

这是一份随时可用的独立参考。它适用于整套技能，不属于某一个 skill。这里的每个 skill 都是用它写出来的，它同样也适用于其他 skill 的产物（一份 `GLOSSARY.md` 及其 ADR、一份 spec、一个任务），只要 agent 需要读它们。它唯一的直接调用者是 [retro](https://aihero.dev/skills-retro)，它会在提议任何 steering 文件或 skill 之前加载这份参考。拿不准哪个 skill 或流程适合某个任务时，[ask-matt](https://aihero.dev/skills-ask-matt) 会在整套里给你指路。
