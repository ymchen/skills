# 仓库指南

Skills 按 bucket folder 组织在 `skills/` 下：

- `engineering/`：日常代码工作
- `productivity/`：日常非代码工作流工具
- `misc/`：保留但很少使用，不推广
- `in-progress/`：beta：有意公开、欢迎反馈，但不随 plugin 发布
- `deprecated/`：不再使用

`engineering/` 或 `productivity/`（**promoted** bucket）里的每个 skill，都必须在顶层 `README.md` 有引用，并在 `.claude-plugin/plugin.json` 的 `skills` 数组中有条目（Claude Code plugin 发布的正是 promoted 集合）。`misc/`、`in-progress/` 和 `deprecated/` 里的 skills 都不得出现在这两个位置。

安装命令以 [.agents/install-block.md](./.agents/install-block.md) 为准。`.claude-plugin/marketplace.json` 是本仓库自己的 marketplace；本仓库所有安装路线都从它安装（包括 Claude Code：`claude plugin marketplace add ymchen/skills`）。改动任一 manifest 后运行 `claude plugin validate . --strict`。[ADR 0002](./.agents/adr/0002-ship-as-a-claude-code-plugin.md) 记录了原委。

顶层 `README.md` 中的每个 skill 条目都必须把 skill 名称链接到其 `SKILL.md`。

每个 bucket folder 都有一个 `README.md`，列出该 bucket 的每个 skill 并附一行描述，skill 名称链接到其 `SKILL.md`。中文译本中每个条目同时给出 `-zh` 版本与英文原文的链接。promoted bucket 的 `README.md` 与顶层 `README.md` 把条目分成 **User-invoked** 和 **Model-invoked**；非 promoted bucket 的 `README.md`（`misc/`、`in-progress/`）使用平铺列表。

`engineering/` 和 `productivity/` 里的 skills 还有面向人的文档页面，位于 `docs/<bucket>/<skill-name>.md`（docs 树在这两个 bucket folder 下镜像 `skills/`）。无论哪个 bucket，公开 URL 都是 `https://aihero.dev/skills-<skill-name>`：docs 路径只是仓库组织方式。在 `engineering/` 或 `productivity/` 新增、重命名或改变 skill 的行为时，按 [.agents/writing-docs.md](./.agents/writing-docs.md) 创建或重新同步其文档页面。完成的页面有四节：**What it does**、**When to reach for it**、**Common questions**、**It's working if**。`writing-docs.md` 提供模板、章节顺序和找问题的方法。非 promoted bucket（`misc/`、`in-progress/`、`deprecated/`）的 skills 没有文档页面。唯一例外是某个 promoted skill 被整体删除：它的页面保留并标记 archived（见 `writing-docs.md`）。

每个 `SKILL.md` 要么是 user-invoked（`disable-model-invocation: true`，并在 `agents/openai.yaml` 中设置 `policy.allow_implicit_invocation: false`，只能由人类调用），要么是 model-invoked（模型和用户都能调用）。见 [.agents/invocation.md](./.agents/invocation.md)。

[`ask-matt`](./skills/engineering/ask-matt/SKILL.md) 是映射所有用户可触达 skill 及其关系的 router。重同步文档页面的触发条件同样适用于它：每当你新增、重命名、删除一个用户可触达 skill，或改变它在流里的位置，都要重读 `ask-matt` 的 `SKILL.md` 并更新它，让这张地图保持准确：它从未提到的新 skill，或它仍在路由的过期 skill，都是会说谎的 router。

要把 `deprecated/` 与 `misc/` 之外的每个 skill 重新链接到本地 harness 的 skill 目录（`~/.claude/skills`、`~/.agents/skills`），运行 `scripts/link-skills.sh`。每个条目都是指向本仓库的 symlink，`git pull` 后即可保持安装的 skills 为最新；新增、删除或重命名 skill 后重跑该脚本。

本仓库的正文（`SKILL.md`、docs、`README.md`、`CHANGELOG.md`、ADR、changeset、代码注释）里不使用 em-dash。遇到需要它的地方就改写：用逗号、冒号、句号、括号或连词，按句子的实际需要选择，不要做机械的字符替换。

每个派发 subagent 的 skill 都必须要求使用全新的上下文窗口启动它。有些 harness（例如 Codex）默认 fork 父对话，而 fork 会继承父对话的上下文，这正是 subagent 需要避开的。

## 中文译文

- 每个上游 skill 在同一 bucket 下都有对应的 `-zh` 目录：`skills/<bucket>/<name>-zh/`，其中 `SKILL.md` 的 frontmatter `name` 为 `<name>-zh`。原文目录 `skills/<bucket>/<name>/` 一律逐字保留、不修改，作为同步上游的基准。
- `zh-manifest.json` 记录 `syncedCommit`，以及每个上游文件到译文路径的映射。改动译文后运行 `node scripts/zh-check.mjs` 校验；`node scripts/zh-status.mjs` 报告待译文件，`node scripts/zh-status.mjs --write` 推进清单。
- 同步流程与翻译规范见 [SYNC.md](./SYNC.md)；译法以 [TRANSLATION-GLOSSARY.md](./TRANSLATION-GLOSSARY.md) 为准。
- 顶层 `README.md` 的链接与 skill 名指向 `-zh` 目录，调用名带 `-zh` 后缀。`docs/` 下的文档页面与其它仓库级文档目前仍是英文原文。

## Agent skills

### Issue tracker

Issues 存放在 GitHub 的 `ymchen/skills`（用 `gh` CLI；默认仓库已指向它，不要提交到上游 `mattpocock/skills`）。见 `docs/agents/issue-tracker.md`。

### Triage labels

五个 canonical triage roles，标签字符串与角色同名。见 `docs/agents/triage-labels.md`。每个 issue 都要对照 [`SCOPE.md`](./SCOPE.md) 判断。

### Domain docs

single-context：仓库根目录一个 `GLOSSARY.md`，ADR 在 `.agents/adr/`。见 `docs/agents/domain.md`。

### Commit conventions

提交信息遵循 Conventional Commits，由 `cog` 通过 commit-msg hook 校验。见 `docs/agents/commit-conventions.md`。

### 中文输出

使用简体中文交流时，表达应自然、直接。普通叙述使用完整中文；专用概念首次出现时可附英文，后文沿用一致的中文称呼。产品名、命令、代码标识符和配置值保持原样。提问、任务和状态汇报应清楚说明实际行动与结果，不逐字直译英文，不堆砌术语。涉及状态、条件和操作时，保持含义准确。
