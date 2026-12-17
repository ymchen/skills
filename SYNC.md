# 中文译文同步记录

当前同步基线：`mattpocock/skills@0cf239c`（2026-12-17）。

本仓库在 `mattpocock/skills` 的基础上，为每个 skill 维护一份 `-zh` 简体中文译文。上游内容变化时，用下面的流程把对应译文刷新到最新。

## 目录约定

| 位置 | 作用 |
| --- | --- |
| `skills/<bucket>/<skill>/` | 上游原文，逐字保留，不做改动 |
| `skills/<bucket>/<skill>-zh/` | 简体中文译文，文件名与原文一一对应 |
| `zh-manifest.json` | 译文清单：记录同步到的上游 commit、39 个 skill 目录，以及每个上游文件对应的译文路径和 blob SHA |
| `scripts/zh-status.mjs` | 对比上游与 `zh-manifest.json`，列出需要补译的文件 |
| `scripts/zh-check.mjs` | 校验译文与清单一致（目录、文件、frontmatter `name`、孤儿文件、上游 skill 增删） |

译文目录里的每个 `SKILL.md`，frontmatter 的 `name` 都是 `<原 skill 名>-zh`，安装后与原文并存、互不覆盖。

## 同步流程

```bash
# 1. 拉取上游
git remote add upstream https://github.com/mattpocock/skills.git   # 只需一次
git fetch upstream

# 2. 看哪些文件变了
node scripts/zh-status.mjs

# 3. 按报告翻译 added / modified 里的文件，删除 removed 里的译文

# 4. 校验结构
node scripts/zh-check.mjs

# 5. 把清单推进到新的上游 commit
node scripts/zh-status.mjs --write

# 6. 在下面的记录里追加一行，提交
```

`--check` 让 `zh-status.mjs` 在有待译文件时以退出码 1 结束，适合放进 CI；`--json` 输出机器可读的报告。仓库的 `.github/workflows/zh.yml` 在每次 push 和 PR 上跑 `zh-check.mjs`，每周一额外跑一次上游漂移报告（只报告，不失败）。

## 翻译规范

- 翻译自然语言：正文、标题、`description`、`agents/openai.yaml` 的 `short_description`。
- 原样保留：目录名、skill 名、slash command、代码块、inline code、文件路径、URL、package 名、frontmatter 键名、YAML/JSON 键名、表格结构与 Markdown 结构。
- 译文里引用其他 skill 时用英文原名，不加 `-zh` 后缀；相对路径（如 `../retro/SKILL.md`）保持不变。
- 术语按 [TRANSLATION-GLOSSARY.md](./TRANSLATION-GLOSSARY.md) 与 [GLOSSARY.md](./GLOSSARY.md) 执行，下面的术语表为速查；同一概念全文只用一种叫法。
- 拿不准是否影响行为时，先原样保留并标记待复核，不要悄悄改写。

## 术语表

| 英文 | 中文 | 说明 |
| --- | --- | --- |
| skill | skill | 产品概念，保留英文；指具体目录时写 `<name>-zh` |
| issue tracker | issue tracker | 说明性语境可写「问题跟踪系统」 |
| ticket | 任务 | 首次出现可写「任务（ticket）」；不使用「票」 |
| decision ticket | 决策任务 | wayfinder 中通过决策解决的任务，与实现任务区分 |
| context window | 上下文窗口 | 涉及新会话时写「全新的上下文窗口」 |
| frontier | 可开始任务集合（frontier） | 首次定义后可简称 frontier |
| seam | seam | 代码设计术语，保留英文 |
| deep module | 深模块 | |
| tracer bullet | tracer bullet | 保留英文 |
| vertical slice | 垂直切片 | |
| red-green-refactor | red-green-refactor | 保留英文 |

## 同步记录

- 2026-12-17：以上游 `mattpocock/skills@0cf239c` 为基线建立中文译文体系。39 个 skill 全部有 `-zh` 译文（36 个移植自 `vinvcn/mattpocock-skills-zh-CN` 并按上游 18 个 commit 的差分补译，新增 `ea-zh`、`perfect-docs-zh`、`software-factory-zh`）；引入 `zh-manifest.json`、`scripts/zh-status.mjs`、`scripts/zh-check.mjs` 与 `.github/workflows/zh.yml`。
