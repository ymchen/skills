# Model-invoked 与 user-invoked

本仓库的每个 `SKILL.md` 都是一个 skill。区分它们的唯一维度是 **invocation**，也就是谁能触达它：

- **User-invoked**：**只有人类输入它的名字**才能触达。在 frontmatter 里设置 `disable-model-invocation: true`（Claude Code），并在 `agents/openai.yaml` 里设置 `policy.allow_implicit_invocation: false`（Codex）。`description` 是**面向人的**：浏览 slash command 的人读到的一行摘要。去掉触发词列表（「当用户说…时使用」）。
- **Model-invoked**：**模型或用户**都能触达。这是默认值：省略 `disable-model-invocation`，也不要写 `agents/openai.yaml` 里的 `policy` 块。`description` 是**面向模型的**，保留丰富的触发措辞（「当用户想要…、提到…、要求…时使用」），这样自动触发才会命中。判断一个 skill 是否该保持 model-invoked 的检验是：_模型能否有用地自主触达它？_（复用是抽出 skill 的理由，不是检验标准。）

每个 harness 用自己的方式把 user-invoked skill 排除在模型的触达范围之外，所以除了人类没有别的能触发它：任何其他 skill 都不行。user-invoked skill 可以调用 model-invoked skills，但永远触达不了另一个 user-invoked skill。

每个 skill 还在 `SKILL.md` 旁边带一个 `agents/openai.yaml`，存放 Codex 的界面元数据：给 skill 选择器用的 `interface.display_name` 与 `interface.short_description`，以及对 user-invoked skill 来说与 `disable-model-invocation` 配套的 `policy.allow_implicit_invocation: false`。两者要保持一致：一个 skill 在两个 harness 里要么都是 user-invoked，要么都不是。

本仓库是上游 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的简体中文译本：`-zh` 译文与英文原文的 invocation 类型一一对应，只是 `description` 换成中文，触发措辞的含义不变。

各 bucket 的 `README.md` 与顶层 `README.md` 把条目分成 **User-invoked** 与 **Model-invoked** 两组。

## 它们之间的依赖

依赖的写法是明确指示**调用 Skill 工具**并给出 skill 名（`Call the Skill tool with "grilling"`），不是深层 `../other-skill/FILE.md` 交叉引用，也不是丢一句裸的 `/skill` 让模型自己理解。点名工具才能让它真正触发：多数 harness 把 skill 调用暴露成模型可以调用的工具，写清楚这一点比在正文里丢一个 `/name` 然后指望它被当成命令命中率高得多。去掉开头的 `/` 也让它保持 harness 中立，而不是更差：单独一个 skill 名不携带任何关于它属于哪个 harness 触发语法的假设。共享的参考文档放在拥有它的 skill 内部；其他 skill 通过调用 Skill 工具去取那份材料，而不是跨目录链接。

这里说的是**操作性**指令：skill 自己的步骤要求 agent 现在就去运行另一个 skill。只是为人类列出一批可选 skill 的路由文字（`ask-matt`、各 bucket 的 `README.md`）没有在调用任何东西，所以它继续把 `/skill` 形式的名称当普通标签用。

Skill 工具每次调用只接受一个 skill。一个步骤需要两个 skill 就是两次调用，不是一次调用带两个名字：要写成（`Call the Skill tool twice, for "grilling" and "domain-modeling"`），而不是「用 X 和 Y 调用它」，后者会被读成一次调用同时接受两者。

整套约定只对被点名的 skill 是 **model-invoked** 时才成立。user-invoked skill 永远无法这样被触达，没有例外：按上面的不变量，任何其他 skill 都不能调用它，包括通过点名给 Skill 工具。当一个步骤的前提是 user-invoked skill（例如 `setup-matt-pocock-skills-zh`）时，把它写成让人类执行的指令：「告诉用户运行 `/setup-matt-pocock-skills-zh`」，绝不要写成 Skill 工具调用。

## 被动的领域工作与主动的领域工作

仅仅为了词汇而_阅读_ `GLOSSARY.md` 是一行散文式指针，不是 `domain-modeling` skill。只有主动的构建与打磨纪律（挑战术语、跑边界场景、写 ADR、内联更新 `GLOSSARY.md`）才是 `domain-modeling`。