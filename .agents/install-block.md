# 规范的安装块

一套安装说法，一种措辞。`README.md`、`.changeset/*` 和 `docs/` 下的每个页面都只能说**这个**，不能另写。先改这里，再往外同步。

## 优先托管式安装

先讲会自我更新的安装方式。只有对没有这种安装方式的 agent，才退回到 skills.sh，并标注为「手动更新」。只有当用户不需要执行命令就能更新时，才把一条路线称为托管式。一次性的 opt-in 放在对应安装命令旁边。不要承诺「即时」。

本仓库是 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的简体中文译本，所以所有路线都从本仓库自己的 marketplace 安装：`.claude-plugin/marketplace.json` 与 `plugin.json`。这些路线只有在 `plugin.json` 的 `version` 变化时才会重装。Release workflow 运行 `npm run version`，它把 `package.json` 的版本号复制过去，所以「chore: version skills」PR 合并时用户就拿到一次发布。

| Agent         | 路线                              | 会自我更新吗                                                     |
| ------------- | --------------------------------- | ---------------------------------------------------------------- |
| Claude Code   | `@mattpocock` marketplace         | 会，默认开启                                                     |
| Codex         | `@mattpocock` marketplace         | 会，启动时，默认开启                                             |
| Copilot CLI   | `@mattpocock` marketplace         | 会，需要一次性设置 `autoUpdate: true`                            |
| VS Code       | Chat: Install Plugin From Source  | 会，每天一次，默认开启                                           |
| Gemini CLI    | `gemini skills install`（复制文件） | 不会。Gemini 扩展需要扁平的 `skills/<name>/` 布局                |
| 其他所有 agent | skills.sh                        | 不会。运行 `npx skills update`，新 skill 需要重跑 `add`          |

来源（2026-10-08）：Codex `core-plugins/src/manager.rs`；Copilot [cli-config-dir-reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference)；VS Code `pluginAutoUpdate.ts`；Gemini `skillLoader.ts`。

没有人拿 Auggie、Droid、Qwen 或 Goose 在本仓库上跑过，所以它们先留在 skills.sh，直到有人验证。

## Claude Code

<canonical-block name="claude-code">

```bash
claude plugin marketplace add ymchen/skills
claude plugin install mattpocock-skills@mattpocock
```

默认自我更新。上游英文原版位于官方 marketplace（`claude-plugins-official`），中文版通过本仓库自己的 marketplace 安装。

</canonical-block>

## Codex

<canonical-block name="codex">

```bash
codex plugin marketplace add ymchen/skills
codex plugin add mattpocock-skills@mattpocock
```

启动时自我更新。

</canonical-block>

## GitHub Copilot（CLI 与 VS Code）

走 marketplace，不要用 `copilot plugin install ymchen/skills`。Copilot 已弃用直接装仓库的方式，而且它们无法自动更新。`extraKnownMarketplaces` 条目遵循官方 schema，但还没有人实际跑过。

<canonical-block name="copilot">

```bash
copilot plugin marketplace add ymchen/skills
copilot plugin install mattpocock-skills@mattpocock
```

然后一次性地往 `~/.copilot/settings.json` 加入：

```json
{
  "extraKnownMarketplaces": {
    "mattpocock": { "source": { "source": "github", "repo": "ymchen/skills" }, "autoUpdate": true }
  }
}
```

在 VS Code 中运行 **Chat: Install Plugin From Source**，输入 `https://github.com/ymchen/skills`。它每天更新。

</canonical-block>

## Gemini CLI

Gemini 不读 `.claude-plugin`，而 `--path` 一次只接受一个 bucket。每个 promoted bucket 装一次，正好得到 promoted 集合（27 个 skill，2026-10-07 验证）。

<canonical-block name="gemini">

```bash
gemini skills install https://github.com/ymchen/skills.git --path skills/engineering
gemini skills install https://github.com/ymchen/skills.git --path skills/productivity
```

重跑这两条命令即可更新。

</canonical-block>

## 其他所有 agent，或需要可编辑文件（skills.sh）

`-a` 用于预选 agent。注释里列出的每个 agent 都在 2026-10-07 跑过。优先用 skills.sh，而不是 agent 自带的仓库安装器（例如 `amp skill add` 或 `pi install git:…`），因为后者还会把 `misc/` 和 `in-progress/` 一起拉进来。`npx skills update` 会跳过 `add` 之后上游新增的 skill，所以安装块要提醒用户重跑 `add`。

<canonical-block name="other-agents">

```bash
npx skills@latest add ymchen/skills -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; 省略 -a 则手动选择
```

安装器询问要装哪些 skill 时，请包含 `setup-matt-pocock-skills-zh`。更新时运行 `npx skills@latest update`，并重跑 `add` 以获取新 skill。

</canonical-block>

单独提到某一个 skill 时，用单 skill 形式。`docs/` 页面不使用这个块，因为 ai-hero 会在正文上方渲染安装 widget。见 [writing-docs.md](./writing-docs.md)。

<canonical-block name="skills-sh-one-skill">

```bash
npx skills@latest add ymchen/skills --skill=<name>-zh
```

```bash
npx skills@latest update <name>-zh
```

</canonical-block>

`skills@latest` 是各处固定的写法。

## 两条路线互斥

plugin 是一个托管的、只读的、你订阅的包。skills.sh 写出的是你自己拥有并可以编辑的文件。两个都装，用户的每个 skill 都会有两份：永远要说「只选一个」。