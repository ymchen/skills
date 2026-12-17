## 它做什么

`domain-modeling` 在你做设计时构建并打磨项目的**统一语言**（ubiquitous language）。它会质询与术语表冲突的用词，在你用了含糊的词时要求一个精确的词，并用一个具体场景检验一种关系，直到边界精确为止。

它是**主动**的实践，不是被动的实践。任何 skill 都可以读 `GLOSSARY.md` 来借用词汇。这个 skill 用于你正在*改变*模型的时候，这正是它会打断你的原因。它会在你敲定一个术语的当口，在对话中间就把它写进 `GLOSSARY.md`，而不是最后才交出一份整齐的术语表。最后才写的术语表只是对一个 [session](https://www.aihero.dev/ai-coding-dictionary/session) 的总结；对话中写入的版本才是这个 session 的产出。

## 何时使用

输入 `/domain-modeling`，或在任务适合时由 agent 自动使用它。实际上，自动调用是这个 skill 最薄弱的一环。当 `grill-with-docs` 或 `wayfinder` 说要加载它时，[models](https://www.aihero.dev/ai-coding-dictionary/model) 常常会加载 `grilling` 而跳过这一个。如果一场 [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) session 跑完，`GLOSSARY.md` 到最后没有变化，那就是发生了这种情况。要把它和其他 skill 一起按名字调用。

当问题出在*词语*上时，用它：

| 情况 | 做法 |
| --- | --- |
| 两个人对“cancellation”的理解不同 | `domain-modeling`：选出规范词，把另一个列在 `_Avoid_` 下 |
| “Account”在三个文件里干了三份活 | `domain-modeling`：把它拆成 Customer 和 User |
| 你刚做了一个难以回退的架构选择 | `domain-modeling`：如果这个选择达到了门槛，它会提出一份 ADR |
| 模块的*形状*才是问题：seam 放在哪里、接口有多深 | [codebase-design](https://aihero.dev/skills-codebase-design) |
| 你想在动手构建前，让整个计划被彻底盘问 | [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，它在下面驱动这个 skill |
| 你想查一个词，而不是改它 | 什么都不用。读 `GLOSSARY.md`。它是一个文件。 |

## 前置条件

一开始不需要任何东西。这个 skill 写入两个地方，两个都是按需惰性创建：

- **`GLOSSARY.md`** 位于仓库根目录。在你敲定第一个术语时，skill 会创建它。如果仓库根目录有 `GLOSSARY-MAP.md`，术语会写进该映射指向的对应上下文的 `GLOSSARY.md`，而不是根目录这个。
- **`docs/adr/`**。第一份达到门槛的 ADR 出现时，skill 会创建它。

开始前不需要存在任何东西，skill 也不会预先创建任何东西。

## 两种产物，两个门槛

术语表和 ADR 的门槛不同。这个 skill 的大多数麻烦，都来自把两者混为一谈。

| | `GLOSSARY.md` | `docs/adr/NNNN-slug.md` |
| --- | --- | --- |
| 放什么 | 术语。用一两句话说明一个东西**是**什么，被排斥的同义词列在 `_Avoid_` 下 | 一个决定，用一到三句话写清：背景、选择、理由 |
| 写入门槛 | 一个含糊的术语变成了规范词 | **三条全部满足**：难以回退、没有背景会让人意外、是真实取舍的结果 |
| 何时写 | 在术语敲定的当下，当场写入 | 主动提供，不擅自写入 |
| 从不放 | 实现细节、[spec](https://www.aihero.dev/ai-coding-dictionary/spec)、草稿本、一般编程概念 | 本次 session 所做每个选择的日记 |

ADR 的三条检验只要缺一条，就没有 ADR。容易回退的决定反正会被回退；不令人意外的决定，没有人会问起；没有真正替代方案的决定，只是在记录你做了显而易见的事。

`GLOSSARY.md` 的规则最重要，因为它是实践中会被打破的那一条。**它只是一份术语表，别无其他。** 如果不加约束，模型会把“写入 `GLOSSARY.md`”当成允许把你说过的每个答案都落盘的许可，这个文件就会变成一份不断增补的 spec。这是关于这个 skill 报告最多的问题，横跨好几个模型。

## 交叉引用，以及它在哪里停下

当你说某样东西是怎么工作时，skill 会检查代码，并指出任何矛盾。*“你的代码取消整个 Order，但你刚说部分取消也可以，到底哪个对？”* skill 会让语言和代码在改动任何一方之前，先公开对质、达成一致。

它只交叉引用**代码**和已提交的 `GLOSSARY.md` 及 ADR，别的都不看。它不搜索你的 issue tracker。如果你们团队几个月前在一个已关闭的 issue 里争论过一个命名冲突并有了结论，这个 skill 会像新问题一样重新提出来。已经有[一个开放的请求](https://github.com/mattpocock/skills/issues/717)要修这个。在那之前，变通办法是把这条指示写进你自己的 `docs/agents/domain.md`，skill 们本来就会读它。

## 常见问题

**我的 `GLOSSARY.md` 有 500 行。1,000 行。3,000 行。我该怎么办？**
体量是症状。原因是这个文件吸收了从来不属于术语表的实现细节和决定。修复办法是一句直接的指示：`/grill-with-docs make my GLOSSARY.md more concise and remove any implementation details from it`。对臃肿的文件运行它，大部分内容都会消失。只有当文件已经精简，但仍然覆盖两个读者不想同时装进脑袋的领域时，才用 `GLOSSARY-MAP.md` 拆分。拆分一个臃肿的文件，你只会得到好几个臃肿的文件。这个 skill 在这方面的指引还不够强，无法从源头阻止增长，跟踪这个问题的 issue 也仍然开着。

**我需要 `GLOSSARY.md` 还是 `GLOSSARY-MAP.md`？**
从一份 `GLOSSARY.md` 开始。数[限界上下文](https://martinfowler.com/bliki/BoundedContext.html)，不要数包：一个有二十个包的 monorepo 可以共用一套语言。当同一个词在仓库的两个部分里意思不同、而且两个意思都对时，再改用 `GLOSSARY-MAP.md`。要拆分，运行 `/domain-modeling split GLOSSARY.md by bounded context`。每个上下文都有自己的 `GLOSSARY.md`，仓库根目录的映射会链接到它们。

**为什么是 `GLOSSARY.md` 而不是 `CONTEXT.md`？**
在 1.3.0 之前它是 `CONTEXT.md`（以及 `CONTEXT-MAP.md`）。这个文件只是一份术语表，别无其他，所以 `GLOSSARY.md` 这个名字本身就说明了这一点；而且正如一位读者说的：“有 AI agent 时，一切都是 [context](https://www.aihero.dev/ai-coding-dictionary/context)。” 如果你的仓库里还有 `CONTEXT.md`，重跑 `/setup-matt-pocock-skills`：它会提议把文件 `git mv` 掉，并更新 `docs/agents/domain.md`。这一整套里的每个 skill 都查找 `GLOSSARY.md`，所以保留旧名字意味着每个都要打补丁。

**`/ubiquitous-language` 去哪了？**
它被移除了，不是被弃用。它的职责并入了 `domain-modeling`，后者持续维护整个模型，而不是从一次对话里倒出一份术语表。词汇的执行现在更重要，而不是更不重要。它在 grilling、triage 和 mapping 的下面运行，而不是作为另一个你需要记得的单独步骤。

**一个没有术语表的代码库，怎么给它弄一份术语表？**
明确地要一份，而不是等它慢慢积累。`/grill-with-docs help me scaffold my existing repo with a GLOSSARY.md` 是文档里写的路线。准备好迎接一场长时间的盘问。有用户报告说，在文件成型之前问了 50 多个问题。在 brownfield 仓库上，顺带的使用让术语表积累得太慢了。

**我可以保留领域模型，同时用我自己的 ADR 格式吗？**
目前不能干净地做到。术语表这一半和 ADR 这一半装在一个 skill 里，所以一个有既定 ADR 约定（模板不同、位置不同、命名不同）的团队会拿到和它内部风格冲突的指令。现在的选项是：把 skill 复制到本地再改，或者在你仓库自己的 agent 文档里覆盖 ADR 的约定。把两者拆开是一个[开放的请求](https://github.com/mattpocock/skills/issues/557)。

**术语表真的值回成本吗？它多了一份要审的产物，而且还可能过时。**
有时不值。DDD 离实现越近，用处就越小。回报在上游，在命名和概念对齐上，而不在聚合和分层仪式上。同义词控制对命名边界很重要：模块名、表名、状态枚举、issue 标题、CLI 命令。在普通散文中它就远没有那么重要。还有一种反对意见：领域术语压缩的是已经共享这些术语的*人之间*的交流，而 agent 对平实的语言描述的反应是一样的。按这种解读，术语表的价值是让你和你的审阅者与 agent 正在做的事保持一致，而不是让 agent 变得更好。只做一天的构建，跳过它。另外，一份没有审阅过、由 agent 写的术语表比没有还糟：它满是信心十足的断言，后来的 session 会把它们当真。

**它能替我把含糊的 prompt 变成领域语言吗？**
不能，也没有做这种 skill 的计划。你自己不理解的领域语言，写下来也没有意义。这个 skill 在你已经理解之后强制精确；它不会凭空发明你没有的词汇。相关的陷阱是不做建模就用领域词汇。把正确的名词摆在错误的概念上，产出的东西读起来对，实际上不对。

## 它正常工作的标志

- 它会打断你，在你说话说到一半时问清楚你说的两样东西是哪一样，而不是挑一个继续往前走。
- `GLOSSARY.md` 在对话**进行中**变化，而不是最后突然来一大波。
- 它会拒绝为一件你明天就能撤销的事写 ADR，并说明三条检验里哪一条没通过。
- 新条目用一两句话说明一个东西*是*什么，并在 `_Avoid_` 下写出你放弃的那些词。
- 当你的代码和你的句子不一致时，它会把你写的代码引回来对质。
- `GLOSSARY.md` 变短的次数和变长的次数一样多。

## 它在整体中的位置

`domain-modeling` 是一个**由模型调用的参考**，它*在*其他 skill 下面运行的时候比单独运行更多。[grill-with-docs](https://aihero.dev/skills-grill-with-docs) 通过一场 grilling session 驱动它，[wayfinder](https://aihero.dev/skills-wayfinder) 在绘制地图时加载它，[triage](https://aihero.dev/skills-triage) 用它来让 [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) 保持项目自己的说法，[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 在决定落定时调用它。它最亲近的兄弟是 [codebase-design](https://aihero.dev/skills-codebase-design)。它们合起来是其他一切下面的词汇层，这个负责*领域*，那个负责模块的*形状*。它也可以被直接调用：当你只想要这门功夫，不想承诺某个本来会加载它的 skill 的步骤时。当你拿不准哪个 skill 合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
