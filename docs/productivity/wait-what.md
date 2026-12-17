## 它做什么

当你没看懂一条消息时，你输入 `wait-what`。然后 [agent](https://www.aihero.dev/ai-coding-dictionary/agent) 会把它刚刚说过的话重新讲一遍。它补上你缺的上下文，用平实的语言来写，并使用你项目 `GLOSSARY.md` 里的词汇。

这个 skill 只有三行。这是设计，不是没写完的草稿。针对啰嗦的 skill 通常会失败，因为它们会变长。一个四百行的简洁 skill 仍然会让 [model](https://www.aihero.dev/ai-coding-dictionary/model) 啰嗦，因为模型复制的是 skill 的长度，而不是它提出的要求。这一个只有一个精确的引导词，别的什么都没有。

## 何时使用

你要输入 `/wait-what` 来调用它。agent 不会自己来用它，也不该。只有你知道自己从什么时候开始跟不上了。

一发现自己开始扫读，就用它。比如，agent 开始用它自创的术语，一句话里塞了五个缩写，或者解释了一个你从没看到过前提的决策。它修的是你已经在进行的这段对话。要想让术语根本不出现，用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，它会在一开始就建立共享语言。

## 名字就是机制

起作用的引导词是 **wait**。“简洁一点”是关于 agent 输出的一条指令，模型会靠裁剪字词来执行它，结果让你更跟不上。**Wait** 说的是*你*的状态。它表示你在这里听不懂了。听到“简短点”的 agent 写出的是被裁过的碎片。听到“等一下，你把我弄丢了”的 agent 会退回去解释。

这个区别就是整个 skill。所有流行的啰嗦解法命名的都是*输出*：`/tldr`、`/no-fluff`、`/talk-normal`。模型会矫枉过正，变成更短但没更清楚的碎片。命名*听者*则同时要求两半：更少的词 **还有** 你缺的上下文。

这个 skill 说的是重新讲**那个**，不是“上一条消息”。让你跟丢的通常不止一段，所以由 agent 决定往回退多远。

## 它接入你已有的语言

正文复用了你全局 `CLAUDE.md` 和项目 `GLOSSARY.md` 里已有的引导词。ASD-STE100 简化技术英语定下语体。统一语言提供名词。这个 skill、`CLAUDE.md` 和 `GLOSSARY.md` 用的是同样的 [tokens](https://www.aihero.dev/ai-coding-dictionary/token)，所以调用它不是一条新指令，而是对 agent 已经答应过的一条指令的提醒。

如果你没有 `GLOSSARY.md`（也没有一个 `GLOSSARY-MAP.md` 为当前上下文指向一份），这个 skill 仍然能用。你只会失去领域词汇这一半。

## 它正常工作的标志

- 重讲之后**更短、更清楚**，而不是更短、更生硬。
- 它补上你缺的前提，而不只是删词。
- 项目的名词取代了那些自创词。你 `GLOSSARY.md` 里的术语回来了。
- 你可以连续用两次，它也不会退化成惜字如金。

## 它在整体中的位置

你可以在任何时刻、任何对话里、任何其他 skill 之内使用 `wait-what`。它事后修补一条消息。真正的解决办法是事先商定好的共享语言，那就是 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)：一场 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 会话，边走边运行 [domain-modeling](https://aihero.dev/skills-domain-modeling)，它会把你们双方使用的词记录进你的 `GLOSSARY.md`。如果你拿不准此刻该用哪个 skill，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
