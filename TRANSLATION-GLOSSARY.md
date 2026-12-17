# 翻译术语表

记录本仓库已决定的中文译法与翻译约定。翻译规范见 [SYNC.md](./SYNC.md) 的「翻译规范」。

## 已决定的翻译

| 英文术语 | 中文译法 | 说明 |
| --- | --- | --- |
| `skill` | skill | 产品概念，保留英文；指具体目录时写 `<name>-zh` |
| `issue tracker` | issue tracker | 说明性语境可写「问题跟踪系统」 |
| `ticket` | 任务（ticket） | 首次出现可写「任务（ticket）」；不使用「票」 |
| `decision ticket` | 决策任务 | `wayfinder` 中通过决策解决的任务，与实现任务区分 |
| `claim a ticket` | 认领任务 | 开始工作前把任务分配给自己 |
| `blocker` / `blocking edge` | 前置任务 / 前置依赖 | 某项任务开始前必须完成的工作及其依赖关系 |
| `frontier` | 可开始任务集合（frontier） | 首次定义后可简称 frontier；按语境写出判断条件 |
| `context window` | 上下文窗口 | 涉及新会话时写「全新的上下文窗口」 |
| `seam` | seam | 代码设计术语，保留英文 |
| `deep module` | 深模块 | |
| `tracer bullet` | tracer bullet | 保留英文 |
| `vertical slice` | 垂直切片 | |
| `red-green-refactor` | red-green-refactor | 保留英文 |
| `plain English` | 平实的语言 | 语言中立，不写「平实的英文」 |
| `ASD-STE100 Simplified Technical English` | ASD-STE100 简化技术英语 | `ASD-STE100` 是规范代码，不译 |
| `GLOSSARY.md` / `GLOSSARY-MAP.md`（文件名） | 保留英文，不本地化 | 文件名是行为关键的 identifier，正文用 inline code 引用 |
| docs 页面章节标题 | 它做什么；何时使用；常见问题；它正常工作的标志；它在整体中的位置；前置条件 | 对应 `What it does`、`When to reach for it`、`Common questions`、`It’s working if`、`Where it fits`、`Prerequisites` |
| skill 文件结构性标题 | `Steps` 译「步骤」；`Reference` 译「参考」 | bucket 名（`Engineering`/`Productivity`/`Misc`）与 invocation 术语（`User-invoked`/`Model-invoked`）不译 |

## 翻译约定

- 只翻自然语言：正文、标题、`description`、`agents/openai.yaml` 的 `short_description`。
- 原样保留：目录名、skill 名、slash command、代码块、inline code、文件路径、URL、package 名、frontmatter 键名、YAML/JSON 键名、表格结构与 Markdown 结构。
- 译文里引用其他 skill 时用英文原名，不加 `-zh` 后缀；相对路径（如 `../retro/SKILL.md`）保持不变。
- 行文不使用中文破折号与英文 em-dash，改用逗号、冒号、分号、括号或拆句。
- 中文以自然、准确、一致、可执行为标准；不逐字直译，也不为了口语化而省略工作流的状态、条件和操作约束。
- 同一概念全文只用一种叫法。拿不准是否影响行为时，先原样保留并标记待复核。

## 如何更新本表

- 新术语或译法分歧先以 Issue 或 PR 提出，写进下面的待定区。
- 决定后移入「已决定的翻译」表。
- 应用时按大小写不敏感匹配，同一术语的大小写变体视为同一术语。
- 不要删除历史行。

## 待定（翻译请求）

| 英文术语 | 来源引用 | 建议译法 | 状态 | 备注 |
| --- | --- | --- | --- | --- |
| （暂无） | | | | |
