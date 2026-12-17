## 它做什么

`setup-matt-pocock-skills` 回答关于一个仓库的三个问题：issue 放在哪里、triage 标签叫什么、domain 文档放在哪里。它把答案记录为 `docs/agents/` 下的 markdown 文件。

这些文件是仓库之间唯一不同的地方。skill 本身在哪里都一样。它们运行时读取 `docs/agents/issue-tracker.md`，照它说的做。这就是为什么这套 skill 不绑定 GitHub，也是为什么你永远不用改动 skill 文件去把它指向另一个 tracker。用「把 skill 接到自定义 issue tracker」这句话调用它，任何你能用程序连接的东西都能用，skill 本身不用改。

它是一个由提示驱动的 skill，不是确定性的脚本。它读取你的 `git remote`、`CLAUDE.md` 和 `GLOSSARY.md`，提出它发现的结果，并在写入任何东西之前等你确认。

## 何时使用

你需要输入 `/setup-matt-pocock-skills` 来调用它；[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 不会主动使用它。它的元数据故意把它标为不可调用，这样其他 skill 无法替你触发它。

每个仓库用一次，放在你第一次使用其他任何工程 skill 之前。如果 [triage](https://aihero.dev/skills-triage)、[to-spec](https://aihero.dev/skills-to-spec)、[to-tickets](https://aihero.dev/skills-to-tickets) 或 [wayfinder](https://aihero.dev/skills-wayfinder) 开始猜测你的 issue 该去哪里，或者打上你的 tracker 没有的标签，就说明这个仓库还没有设置过。你可以在项目进行到一半的仓库里运行它。这个 skill 会读取已经存在的内容，所以之前的工作不会丢。

## 前置条件

它会写进你运行它的那个仓库：

| 它写什么 | 写到哪里 |
| --- | --- |
| `issue-tracker.md` | `docs/agents/` |
| `domain.md` | `docs/agents/` |
| `triage-labels.md` | `docs/agents/`，仅当安装了 `triage` skill 时 |
| 一个 `## Agent skills` 区块 | `CLAUDE.md` 或 `AGENTS.md` 中已经存在的那个 |

这些全都是 markdown，由你提交。没有用户级或全局模式。配置就在仓库里，所以每个仓库各有一份。

## 三个决定

每一节都从推荐的答案开始，并跳过探索已经回答了的问题。大多数运行只需要两次确认。

| 决定 | 它提议什么 | 什么时候会问 |
| --- | --- | --- |
| **Issue tracker** | 与你的 `git remote` 匹配的那一个 | 总是会问，因为这是唯一一个真正的选择 |
| **Triage 标签** | 保留五个规范名称（`needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`、`wontfix`） | 仅当安装了 `triage` skill 时 |
| **Domain 文档** | 单上下文：根目录下一个 `GLOSSARY.md` 加一个 `docs/adr/` | 仅当它发现多个限界上下文时，然后它会提供多上下文的 `GLOSSARY-MAP.md` |

tracker 的选项：

| 选项 | issue 放在哪里 | 需要什么 |
| --- | --- | --- |
| **GitHub** | 仓库的 GitHub Issues | `gh` CLI |
| **GitLab** | 仓库的 GitLab Issues | `glab` CLI |
| **本地 markdown** | 本仓库 `.scratch/<feature>/` 下的文件 | 什么都不需要，连 remote 都不要 |
| **其他** | 你说哪里就哪里 | 你写一段话描述工作流 |

前三个作为模板随 skill 一起发布，开箱即用。本地 markdown 是一个完整选项，不是退路。这个 skill 支持没有 remote 的单人项目。有一个注意事项：如果你用 GitHub，就不要用本地 markdown。它们是二选一的关系，挑一个。

「其他」同样是一个完整选项。Jira、Linear、Azure DevOps 和 Beads 都是这样工作的。你描述工作流，skill 把你的文字记进 `docs/agents/issue-tracker.md`，下游 skill 就照着这段文字做。用户已经做出过这样的东西：基于 [MCP](https://www.aihero.dev/ai-coding-dictionary/mcp) 的 Jira 变体、一个长得像 `gh` 的 Gitea CLI、一个手搓的本地仪表盘。

## 常见问题

**我必须用 GitHub 吗？**

不必。GitHub、GitLab 和 `.scratch/` 下的本地 markdown 都有现成的模板，其他任何东西也都能走「其他」这条路。这是被重复问得最多的问题，措辞大致是：*「hard locked to github」*、*「can I use GitLab / Jira」*、*「what about Azure DevOps」*。答案始终一样：做选择的是 setup，不是 skill。

**更新 skill 之后需要重新跑它吗？**

v1.1 之后，直接的回答是需要。这个 skill 自己结尾的消息说得软一些：只有在切换 tracker 或重新开始时才让你重跑。两种说法都站得住。种子模板会随版本变化，所以旧版本留下的 `docs/agents/issue-tracker.md` 可能和现在读它的 skill 对不上。如果某个下游 skill 的做法和文档描述的不一样，就重跑 setup。它很便宜。

**它写到了 `CLAUDE.md`，但我用的是 Codex。**

这是一个已知缺口，目前仍然开放。选文件的规则是「如果 `CLAUDE.md` 存在就编辑它，否则编辑 `AGENTS.md`」。它检查的是哪个文件存在，而不是哪个 [harness](https://www.aihero.dev/ai-coding-dictionary/harness) 在运行。在一个留着 Claude Code 的 `CLAUDE.md` 的仓库里，skill 会把它的 `## Agent skills` 区块写进 Codex 从不读的文件。用户有两个变通办法：手动把区块移到 `AGENTS.md`，或者让 `AGENTS.md` 作为正本、把 `CLAUDE.md` 做成指向它的一行指针。如果两个文件都不存在，skill 会问你要创建哪一个，而不是替你选。这让一些以为它会自己决定的人感到困惑。

**它没有创建我的 triage 标签。**

它不会创建。`docs/agents/triage-labels.md` 是一张*映射表*：它告诉 `/triage` 你的 tracker 里哪些字符串对应五个规范角色。它不会运行 `gh label create`。在一个全新的 GitHub 仓库里，这些标签还不存在，用户已经把这件事当过 bug 提交不止一次。有两个后果：

- 如果你的 tracker 已经在用这些规范名称，映射就是一张恒等表，没有什么可配置的。这是预期的常见情况，不是漏了哪一步。
- 这个 skill 也不会创建 [wayfinder](https://aihero.dev/skills-wayfinder) 的 `wayfinder:map` 和 `wayfinder:<type>` 标签，而 `gh issue create --label <missing>` 会失败，不会去创建标签。在 GitHub 仓库上首次运行 wayfinder 之前，请手动创建它们。

**我可以在这里配置其他 skill 的行为吗（[grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) 的节奏、提问格式、语气）？**

不可以。它只配置三样东西：tracker、标签、文档布局。有用户希望把它变成存放个人偏好的地方。答案是：skill 保持自己的主见，不接受个人配置。偏好应该写成平实的指令放在你的 `CLAUDE.md` 里，每个 skill 本来就都会读它。

**我可以把配置放在 `~/.claude` 里，而不提交到每个仓库吗？**

目前不行。一位在多个仓库跑这些 skill 的用户提出了这个请求，但不存在用户级模式。每个仓库都带着自己的 `docs/agents/`。

**有一个配置其他 skill 的 skill，这不奇怪吗？**

有一个存在已久的抱怨给出了肯定的回答，原话是：*「having a skill to set up the other skill does not feel right to me: that means the LLM is configuring its own skills.」* 这个取舍是真实存在的。如果没有设置这一步，每个涉及 issue 的 skill 都得自带一份 tracker 说明。它的产出是你能读、能改的 markdown，这就限制了风险。它写的每个文件你都可以读，可以手工修改。日常的改动就用手改，不要再跑一次。

## 它正常工作的标志

- `docs/agents/issue-tracker.md` 和 `docs/agents/domain.md` 存在；如果装了 `triage`，还有 `triage-labels.md`。
- 你的 harness 读取的指令文件里出现了一个 `## Agent skills` 小节，为上述每个文件各配一行指向它的摘要。
- 它提议的 tracker 与你使用的 remote 匹配，标签字符串也与你的 tracker 里存在的标签一致。
- 之后，`/to-tickets` 发布时不再问你 issue 放在哪里，`/triage` 会应用标签，而不是自己发明。
- skill 文件本身什么都没有改。如果 setup 改了某个 `SKILL.md`，那就是出了问题。

## 它在整体中的位置

`setup-matt-pocock-skills` 是工程流程的**一次性设置**，是其他一切 skill 都假定的前提，而不是链条上的一步。它的邻居就是它的读者：[triage](https://aihero.dev/skills-triage)，它应用这里写下的标签词汇；[to-spec](https://aihero.dev/skills-to-spec) 和 [to-tickets](https://aihero.dev/skills-to-tickets)，它们发布到这里指定的 tracker；以及 [wayfinder](https://aihero.dev/skills-wayfinder)，它读取同一份 tracker 文件的「Wayfinding operations」一节，了解如何存储地图和子 [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)。[domain-modeling](https://aihero.dev/skills-domain-modeling) 之后会补齐 setup 记录的 domain 文档布局。只有当你解决一个术语或一个决定时，它才会创建 `GLOSSARY.md` 和 ADR，所以 setup 之后仓库没有 domain 文档是正常的。至于下一个该用哪个 skill，[ask-matt](https://aihero.dev/skills-ask-matt) 为整套 skill 指路。
