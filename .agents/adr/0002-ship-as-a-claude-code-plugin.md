# 把整套 skill 作为原生 Claude Code plugin 发布；Codex 原生 plugin 暂缓

这些 skill 一直可以通过 [skills.sh](https://skills.sh/mattpocock/skills)（`npx skills add mattpocock/skills`）安装：它把可编辑的 skill 文件复制进用户项目，覆盖 Claude Code、Codex 以及其他遵循 Agent-Skills 标准的 harness。反复出现的需求是**即插即用**的分发方式：把整套 skill 作为一个只读、永远最新、你不去编辑的包订阅，而不是一个你自己拥有的 fork。原生 plugin 系统提供的正是这个。

我们发布原生 **Claude Code plugin**，并且目前**暂缓**原生 **Codex plugin**。这个分裂是由各生态的 plugin manifest 如何选择 skill，与本仓库分 bucket 的布局之间的冲突逼出来的。

## 约束：分 bucket 的 skill 与单路径选择

Skill 放在 `skills/` 下的 bucket 文件夹里：`engineering/` 与 `productivity/` 是 **promoted**（会发布）；`misc/`、`personal/`、`in-progress/`、`deprecated/` **不是**。plugin 只能暴露 promoted 集合，而它横跨其中两个 bucket 文件夹。

- **Claude Code**：`.claude-plugin/plugin.json` 的 `skills` 接受**显式 skill 目录路径的数组**。我们逐个列出 promoted skill，零歧义地排除其他一切，并加上 `.claude-plugin/marketplace.json`，让仓库本身成为只含一个 plugin 的 marketplace。端到端验证过：`claude plugin validate . --strict` 通过，`marketplace add` → `install` 能解析出全部 promoted skill。

- **Codex**：`.codex-plugin/plugin.json` 的 `skills` 只接受**单个路径字符串**（数组会被拒，报 `missing or invalid plugin.json`），Codex 在其下递归发现 `SKILL.md`。无法从一个路径里点名两个 bucket 文件夹，也无法筛选子集。试过并否决了两条变通路径：
  - 指向 `./skills/` 会连带发布 `deprecated/`、`in-progress/`、`personal/`、`misc/`：那些是我们刻意不 promoted 的退役、草稿与个人 skill。
  - 用一个 curated 的扁平目录，里面是指向各 bucket 的**符号链接**，装完就失效：Codex 会把 plugin 目录树复制进自己的缓存并**丢掉符号链接**，skill 到手是空的。

给 Codex 一个只含 promoted 的单一路径，稳健的做法只有两种：(a) **重构**，让 `skills/` 只放 promoted skill（把非 promoted bucket 挪出去，影响面覆盖 `CLAUDE.md`、`scripts/link-skills.sh`、各 bucket README，以及依赖 `in-progress/` 与 `personal/` 的本地开发流程），或 (b) 把 promoted skill 的**副本提交**进一个扁平目录（同步负担，加上第二个事实来源）。两者都是结构性决策，不该塞进「发布 Claude plugin」这件事里。这很可能就是早先没有发布 plugin 的、当事人记不太清的原因：manifest 格式无法干净地表达一个分 bucket 仓库的 curated 子集。

## 决定

- 现在就发布 **Claude Code plugin**（`.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json`），curated 到 promoted 集合，作为 v1.2 的主打交付物。
- 保留 **skills.sh** 作为通用安装器：它今天已经在服务 Codex 与其他 harness，所以没有 Codex 用户会被断了安装路径。
- **暂缓**原生 Codex plugin，直到我们在「把 `skills/` 重构成只含 promoted」与「提交一份生成的扁平副本」之间做出选择。等 Codex 支持 `skills` 数组 / include 列表，或在安装时保留符号链接，再回来看。

## 由此产生的不变量

- 每个 promoted skill 在 `.claude-plugin/plugin.json` 的 `skills` 数组里都有一条（这本是 `CLAUDE.md` 的规则；现在它同时决定 plugin 的内容）。
- `.claude-plugin/plugin.json` 的 `version` 跟随 `package.json` 的版本：发布时一起改。Claude 用 plugin 的 `version` 判断已安装用户何时看到更新。

## 更新，2026-08-05

`mattpocock-skills` 已被 **Claude Code 官方 marketplace** 收录（配置名 `claude-plugins-official`，源仓库 `anthropics/claude-plugins-official`），每个 Claude Code 安装默认都有它。`claude plugins install mattpocock-skills` 现在是文档里的路线，上面那条 `marketplace add` → `install` 路径被取代。安装措辞见 [.agents/install-block.md](../install-block.md)。

官方条目指向本仓库的 git URL 并直接读 `.claude-plugin/plugin.json`，所以不依赖 `.claude-plugin/marketplace.json`。那个文件只作为直接安装本仓库时的兜底保留（未发布的提交，或一个 fork）。

2026-08-05 在 Claude Code 2.1.222 上对着线上条目验证：

- `claude plugins install mattpocock-skills` 无需先加 marketplace 即可解析，并报 `mattpocock-skills@claude-plugins-official`。
- 随后 `claude plugin details mattpocock-skills` 报版本 1.2.0 并加载 promoted skill。
- 条目的 `source` 是 `{"source": "url", "url": "https://github.com/mattpocock/skills.git", "sha": …}`：**sha 是钉住的**，所以一次发布要等那个 pin 移动才到达已安装用户，不是我们打 tag 的瞬间。写作时那个 pin 落后 `main` 两个提交，这就是它列出 22 个 skill 而不是 `plugin.json` 里 24 个的原因。
- 会话内的 `/plugin install mattpocock-skills` **没有**验证：无头会话（`claude -p`）里 `/plugin` 不可用。它跑的是与 CLI 相同的 resolver，文档里的示例写法是 `/plugin install <name>@claude-plugins-official`。

## 更新，2026-10-07

上面那条 Codex 约束不再成立。Codex `main` 接受 `skills` 字符串数组，并在没有 `.codex-plugin/` 时回退到 `.claude-plugin/`（[manifest.rs](https://github.com/openai/codex/blob/main/codex-rs/core-plugins/src/manifest.rs)）。Codex 仍然会丢符号链接。

在 Codex 0.161.0 上，`@mattpocock` marketplace 安装会加载 promoted 的 model-invoked skill，`misc/` 与 `in-progress/` 里一个都不带。Copilot CLI 读同一份 manifest，报「Installed 27 skills」。

## 更新，2026-10-08：托管式安装优先

`@mattpocock` 现在是 Codex、Copilot 与 VS Code 上的主路线，代价是 Copilot 需要一次性 opt-in。Claude Code 仍留在 `claude-plugins-official`，与 2026-08-05 的更新一致，因为它默认自动更新，也不需要 `marketplace add`。

上面的版本不变量现在适用于每条托管路线。`npm run version` 已经通过运行 `scripts/sync-plugin-version.mjs` 维持它。`marketplace.json` 没有 `version` 字段，所以不会漂移。

## 译本说明

本仓库是简体中文译本，通过自己的 marketplace 分发：Claude Code 用 `claude plugin marketplace add ymchen/skills` 再 `claude plugin install mattpocock-skills@mattpocock`，其他 harness 见 [install-block.md](../install-block.md)。官方 marketplace 里的 `mattpocock-skills` 仍指向上游英文原版。