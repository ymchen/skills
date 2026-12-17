## 它做什么

`grill-me` 接过一个**松散的想法**，通过访谈一直问到你能够对它做出承诺。你不需要一开始就有想清楚了的计划，因为这个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 的存在就是为了产出计划。它按**轮**提问。每一轮都是整个**可开始任务集合（frontier）**，也就是所有前置条件你都已经解决掉的问题。所以它绝不会问你一个依赖着它还没听到的答案的问题。

它是**[无状态的](https://www.aihero.dev/ai-coding-dictionary/stateless)**。它不写任何文件，也不留下任何工作区。唯一的结果是那个想法在你脑子里变得更清晰。

## 何时使用

你输入 `/grill-me` 来调用它；[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会自己使用它。请在一个**全新的对话**里开始，而不是接着你已经让 agent 写好的计划继续。

一旦你有一个值得认真对待的想法（一个功能、一个产品方向、一个商业决定、一篇写作），就尽早用它，远在你弄清它涉及什么之前。含糊不是等待的理由，因为这场 session 的存在就是为了消除含糊。如果你已经能精确说明这件事，你就不需要 grill 它了。

三种 grilling skill 里你要哪一个，取决于你面前是什么：

- **任何东西，任何地方。** 用 `grill-me`。它不需要仓库，不写文件，主题也不必是代码。
- **有一个要对齐的代码库。** 用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)。这是同一场访谈，但它是[有状态的](https://www.aihero.dev/ai-coding-dictionary/stateful)：它读你的代码，并把学到的东西记在 `GLOSSARY.md` 和 ADR 里。
- **一次 session 装不下。** 用 [wayfinder](https://aihero.dev/skills-wayfinder)。它把这项工作画成一张地图，并在里面运行 grilling session。

把 [plan mode](https://www.aihero.dev/ai-coding-dictionary/agent-mode) 关掉。plan mode 会让 agent 急着产出一份计划，而你想要它一直问问题。

## 这是一场对话，不是一场面试

这个 skill 负责提问，但**你**掌握范围。人们常常忽略这一点。它决定了这场 session 是把一个想法变成决定，还是产出一堆自信的废话。

失败模式是**被动**：对四十个问题都回答“同意，同意，同意”，最后拿到一份 agent 写、你点头的计划。它感觉很有成效，因为它很长。但你什么也没决定，结果看起来比实际更确定。

主动就意味着掌舵。遇到一个问题问得没你需要的那么细，就反驳它。范围跑偏了就说出来。回答“我不知道”，并且是真心的。这个 skill 帮助工程师，但不替代工程师。结果的质量取决于你回答的质量，而不是问题的数量。

相反方向的错误真实存在，但更少见：在访谈里待得太久，永远到不了代码。

## 可以 grill 的与不可以 grill 的

有些问题可以靠交谈回答。另一些不能，再怎么 grill 也到不了那里。

“一份长表单还是三页？”以及“这个交互应该是什么感觉？”是**不可以 grill 的**。你得先有东西可以反应，才能回答它们。碰到这种问题，就停止 grill。用 [prototype](https://aihero.dev/skills-prototype) 做一个用完就扔的版本，看一看，然后回来用一句话回答。

试图用谈话解决一个不可以 grill 的问题时，session 会变得太长。agent 不断换一种说法，你不断猜，范围随着不确定性一起膨胀。

## 它正常工作的标志

- 你会对某些东西提出异议。一场你完全不反驳的 session，是一场你不需要的 session。
- 问题以几轮到场，而不是一次一个地拖很久，并且后面的轮次明显建立在你之前说过的话上。
- 你会走到一个没想到的地方，因为某个问题让你看到了一个你一直在做却没察觉的决定。
- 到最后，你能向一个不在场的人为每个选择辩护。

## 常见问题

**我该预期多少个问题，又怎么知道它什么时候结束？**
数轮数，不要数问题数。四轮四十六个问题是一场普通的 session。它在 frontier 为空时结束：它走遍了每个分支，不再有任何未说出口的假设。

**它问了我两百个问题。哪里出错了？**
通常是因为范围太大。让 agent 先把工作拆成更小的块，然后逐个 grill。很长的 session 还会漂进 **[dumb zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)**，在那里 [上下文窗口](https://www.aihero.dev/ai-coding-dictionary/context-window) 已经装得太满，问题变得更差。

**我能回到一次只问一个问题吗？**
可以。把下面这句加到你的全局 `CLAUDE.md`：

```
When grilling, ask one question at a time.
```

**如果我确实不知道答案呢？**
就说出来。“我不知道”是一个真实的答案，而一个你回答不了的问题通常意味着该去 prototype，而不是去猜。

**在写 spec 之前要开一个新的 session 吗？**
不用。这场 session 的价值就是你刚刚建起来的 [context](https://www.aihero.dev/ai-coding-dictionary/context)。把同一个对话直接交给 [to-spec](https://aihero.dev/skills-to-spec)。

**模型重要吗？**
比大多数 skill 都重要。Grilling 依赖 [model](https://www.aihero.dev/ai-coding-dictionary/model) 自己对系统如何出错的知识，所以用你最好的那个。实现大多数时候跟着上下文走，所以那里用便宜一点的模型也可以。

## 它在整体中的位置

`grill-me` 是**一个可以到处用、对任何东西用的独立 skill**。因为它是无状态的，所以便携。它不需要仓库、工作区或任何设置，也不假定这个想法是关于软件的。人们用它做商业决策、写作，以及决定接下来做什么：任何他们自己没法想清楚的事。

与 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 唯一的区别是便携性。那个 skill 运行的是同一场访谈，但会读取一个代码库来对齐，并把学到的东西记成 `GLOSSARY.md` 和 ADR。两者在底层都使用 [grilling](https://aihero.dev/skills-grilling) skill。`grill-me` 是用户调用的入口，不保留任何状态。

如果你 grill 的东西最后确实是软件，你可以把同一个对话交给 [to-spec](https://aihero.dev/skills-to-spec)，然后接着走进构建流程（这是一个选项，不是这个 skill 的目的）。当你拿不准哪种流程合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会给你指路。
