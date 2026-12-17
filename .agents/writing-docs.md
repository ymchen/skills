# 写文档页

`engineering/` 与 `productivity/` 里的每个 skill 都有一张面向人的**文档页**，位于 `docs/<bucket>/<skill-name>.md`。docs 树在这两个 bucket folder 下镜像 `skills/`。它发布在 `https://aihero.dev/skills-<skill-name>`；无论哪个 bucket，URL 都是 `skills-<skill-name>`，所以 docs 路径只是仓库组织方式。页面不是 skill，也不是 `SKILL.md` 的副本。只有这两个 bucket 是 promoted，其余（`misc/`、`in-progress/`、`deprecated/`）不发布文档页。

这些 skill 大多是 **user-invoked**：agent 永远不会替你触发它们，所以**你**才是那个必须记住它们存在、以及何时该用的索引。这份记忆就是**认知负荷**。文档页的工作是减轻它：围绕一个 skill 给一位读者定向，让他能把它装进脑子、知道何时该伸手、看清它在系统里的位置。这些页面合起来是一套分布式路由，每张页面是一个节点。

每当一个 promoted skill 新增、改名或行为改变时都要动手：创建或重新同步它的文档页。改名也要移动文件（`docs/<bucket>/<old>.md` → `docs/<bucket>/<new>.md`），因为发布 URL 跟着名字走；在 `engineering/` 与 `productivity/` 之间移动的 skill，其 docs 文件也要移到对应文件夹。`misc/`、`in-progress/`、`deprecated/` 里的 skill 没有页面，因为这三个 bucket 都不是 promoted。从这些 bucket 移*进* `engineering/` 或 `productivity/` 的 skill 会得到页面，反向移动则失去页面。被整体删除的 promoted skill 保留页面并标记为 **archived**：正文保持原样，开头加一段引用块通知（`> **Archived.** ...`），写明它在哪个版本被移除以及有无替代，这样发布 URL 仍然可用。

因为这些页面发布在 `aihero.dev` 上，**每个链接都是绝对链接**：绝不用仓库相对路径。指向另一个 skill 的链接写 `https://aihero.dev/skills-<name>`；指向仓库内的链接写完整的 `https://github.com/ymchen/skills/...` URL。在仓库里能用的相对链接，一旦发布就坏了。

本仓库是上游 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的简体中文译本：`docs/` 下的页面用中文写，结构、章节顺序和链接规则与上游一致，指向本仓库的链接用 `ymchen/skills`。

没有 H1。发布页面从 slug 取标题。

## 页面结构

按下面的模板填写，保持顺序。**固定框架**（`## What it does`、`## When to reach for it`、`## Where it fits`）出现在每一页上。`## Prerequisites` 与自由形式的实质章节只写这个 skill 真正需要的内容，其余删掉。

四个章节让一页值得读：`What it does`、`When to reach for it`、`Common questions`、`It's working if`。前两个给读者定向；后两个是页面停止概括 skill、开始回答读者自身处境的地方。后两个各有一道门槛（见下），但一个两道都没过的页面算未完成，不算「完成了，只是短」。

**页面不写安装命令。** ai-hero 的页面模板自己渲染安装 widget（一个复制按钮、单 skill 命令、整套命令、更新行）在正文上方。页面再写一遍，读者会看到同一个命令两次，而且两份会漂移：曾经手写在每页上的那对命令就是对着旁边的 widget 变旧的。安装措辞属于站点，不属于页面。要改就在 ai-hero 里改；规范措辞见 [install-block.md](./install-block.md)。

<page-template>

## What it does

一到两段平实的文字。先给 skill 的一句话职责，再给**定义性约束**：让这个 skill 与显而易见的默认做法不同的那一个事实（对 `to-spec` 来说：它不会再次访谈用户，而是综合已知内容）。用平实的陈述句写，绝不要写成「定义性约束：」「关键点：」这样的标签式旁白；那种公式读起来就是填充。这一行是页面上最有价值的一行，永远不要省略。

## When to reach for it

你如何、何时伸手拿这个 skill，两个节拍几乎总是都在：

- **调用方式。** 说明是你输入它，还是 agent 触发它。user-invoked skill 写：「你输入 `/<name>` 来调用它，agent 不会自己伸手。」model-invoked skill 写：「输入 `/<name>`，或在任务匹配时由 agent 自动触达。」
- **触发边界。** 索引条目式的写法：「当…时伸手拿它」。当它与邻近 skill 容易混淆时，补上另一半：「至于 <X>，用 [<sibling>](https://aihero.dev/skills-<sibling>)。」

## Prerequisites

可选：只在 skill 需要某些东西就位才能工作时包含，否则整个标题删掉。涵盖：**它写入的工作区**（像 `grill-with-docs` 这样的有状态 skill 会写 `GLOSSARY.md` 与 ADR；`teach` 会建出整个目录，所以要说明它写什么、写在哪）、**前置配置**（`triage`/`to-spec`/`to-tickets` 需要 `setup-matt-pocock-skills` 已配置好 issue tracker），或**仓库专用工具**。一个随处可跑的无状态 skill 没有前置条件，删掉该章节。

## <自由形式的中间部分>

一到三个短章节，用这个 skill *自己的词汇*，让它一下子讲通。标题随 skill 而定：它跑的循环、它产出的产物、它做的分叉、它消灭的那一个反模式。没有规定标题；这些 skill 差异太大，无法统一。

唯一不可协商的一点：**把 skill 的领衔词 / 定义性想法摆出来**（`tight` feedback loop、`deep module`、一次性代码回答一个问题、red-green）。它有两重回报：读者知道了这个 skill *是什么*，也学到了他日后用来*伸手去拿*它的那个词。

## Common questions

读者真的会问这个 skill 的问题，每条用加粗问句，答案写在下面几行。不用子标题。

观察到的问题永远胜过编造的问题，所以在写之前先去找：

- **wiki。** 如果这台机器上存在 `~/repos/matt/personal-wiki`，它是最丰富的来源。它的 `wiki/audience/` 区域围绕读者想要什么、讨论什么、**被什么困住**来组织：先读 `wiki/index.md` 看页面登记，再读与这个 skill 相关的页面。每页都带 `sources:` 回链，指向原始的 X、Discord、GitHub 与邮件线程；wiki 是二手来源，所以要引用提问者自己的问题，而不是 wiki 对它的概括。目录不存在时跳过这一条。
- **本仓库的 issues。** `gh issue list --repo ymchen/skills --search "<skill-name>" --state all`。被问过两次的问题，就是页面欠一个答案的问题。
- **`CHANGELOG.md`。** 任何改名、移动或行为变化都会产生一个「它去哪了？」，页面必须回答。

搜寻结果很薄时，该章节也可以放一个读者显然会问的问题，但**数量要忠实于证据**。讨论充分的 skill 值六个问题；冷门的只值一两个，或者一个都没有。为了匹配内容丰富的页面而给单薄的 skill 凑数，正是该章节被塞满没人问的问题的方式，而编造的问题教不会读者任何东西。

按出现频率排序，最尖锐的在前，并在属实时说出不好听的话：一次很长的 grilling 会话通常意味着范围太大；让模型自己写它的 skill 会写出冗长的东西。没有值得回答的内容时删掉该标题。

## It's working if

几条要点，写明读者在 skill 正常工作时会看到什么。每条的门槛是：读者不打开 `SKILL.md` 也能检验，是自己工作中的信号，或者眼前这次运行的痕迹。「文档越改越好就越短」过关；「library 章节与 `template.sh` 逐字节相同」是给 skill 内部做的合规检查，只是穿了这一节的名字。线索清晰时包含它，含糊时删掉标题。

## Where it fits

总是存在。用一两句话把这个 skill 放回系统里：

- **角色。** 点名：一个**链条步骤**（`grill-with-docs → to-spec → to-tickets → implement → code-review`）、一次**跑一次就好的配置**（`setup-matt-pocock-skills`）、**周期性维护**（`improve-codebase-architecture`，「每隔几天」），或**随时可伸手的独立工具**（`diagnosing-bugs`、`prototype`、`handoff`）。独立工具的定位图就是一句诚实的话，比省掉这一节好得多。
- **邻居。** 一两个真正相关的兄弟 skill，每个都带「因为」从句，用绝对链接。
- **全图。** 指向 [ask-matt](https://aihero.dev/skills-ask-matt)，覆盖整套 skill 的 router，这样本页只是一个节点，永远不必重画整张图。

</page-template>

## 约定

- 讲**为什么**，不讲流程。页面负责定向与定位，绝不复制 `SKILL.md` 的步骤或模板内容：一个在选工具的人不需要 runbook。
- **绝不点名作者。** 页面是技术文档，不是谁说过什么的记录。「Matt 说」「Matt 自己的回答」「他的立场是」、引用回复，全部去掉。问题搜寻得来的发现值得保留，归属不值得。把实质写成关于这个 skill 的平实断言（「修复方式是一条直接指令：…」「这种拆分归结为会话数量」），去掉框架。读者是在决定要不要用一个工具；一个观点加不加归属分量相同，而带归属的观点一旦立场变化就过期。引用*用户*仍然可以：「一位用户报告…」是关于真实世界这个 skill 的证据，并且保持匿名。
- 使用 skill 的**领衔词**（_seam_、_deep module_、_tracer bullet_），让页面与 skill 说同一种语言。
- **有对应词条时用 [AI Coding Dictionary](https://www.aihero.dev/ai-coding-dictionary) 的术语，并在页面上第一次出现时链接它。** 这本词典是 AI coding 的官方词汇：_context window_、_subagent_、_harness_、_primary source_、_agent mode_。优先用它的词，而不是你自造的同义词。把每个术语首次出现链接到 `https://www.aihero.dev/ai-coding-dictionary/<slug>`（slug 是术语小写、非字母数字转成连字符：_context window_ → `context-window`），之后每次出现都不再链接。只在词语带词典含义时链接：领域 *model*、背景 *context* 或认证 *token* 是恰好同形的另一个词。绝不在标题、代码片段或已有链接内链接，也绝不链接一个在本仓库里指的是某个 skill 而非该概念的词。完整术语表：如果这台机器上存在 `~/repos/ai/ai-coding-dictionary/dictionary/` 就读它（一个术语一个文件，文件名*就是*术语），否则读 [mattpocock/dictionary-of-ai-coding](https://github.com/mattpocock/dictionary-of-ai-coding)，两者都是事实来源。
- **分支放进表格或列表，绝不写进段落。** 页面呈现选择时（skill 能产出的两种产物、触发它的四种处境、边界上的五个选项），读者是在扫描与自己处境匹配的那一行。写成段落会逼他全读一遍才能找出来。一张短的 markdown 表格（左列条件，右列怎么做）或一组要点，一眼就能还给他。分支出现在哪里都适用，最常见于 `## When to reach for it` 与自由形式的中间部分。
- 页面本身要低负荷。它讲的是低认知负荷的 skill；多余的结构（备用标题、重复的链接）正是它所反对的东西。

## 完成的标准

- 页面位于 `docs/<bucket>/<name>.md`，改名或移动 bucket 后没有残留的旧页面。
- 页面不带源码链接，也不自己写安装命令。
- `## What it does` 讲出定义性约束，用平实散文，而不是标签式旁白。
- 页面不点名、不引用作者：每个断言自己站得住。
- `## When to reach for it` 说明调用方式与触发边界。
- `## Where it fits` 点明角色，并链接到 `ask-matt`。
- 有前置条件（工作区、前置配置、工具）时写明，没有时该章节不存在。
- 中间部分把领衔词摆出来。
- 页面用到的每个 AI Coding Dictionary 术语都按词典拼法写，并且只有首次出现链接到词典条目。
- 每个多路分支都是表格或列表，不是要读者整段读完的散文。
- 真实问题的搜寻跑过了（wiki、issues、changelog），`## Common questions` 的篇幅与找到的东西匹配，没有为了对齐更丰富的页面而注水。
- `## It's working if` 的每条都能在不打开 `SKILL.md` 的情况下检验。
- 各章节按模板顺序出现。
- 每个链接都是绝对链接，并且都能解析。