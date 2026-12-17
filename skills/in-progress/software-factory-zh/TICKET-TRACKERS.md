# 工单跟踪器

> 调研于 2026-10，不保证仍然最新。用它摸清方向，然后自己调研当前的选项：产品、价格、限制和 beta 变化很快。

工单跟踪器是软件工厂的人机接口。下面每一种类型都只是一个起点：读读它是什么、工厂什么时候选它，然后拿示例对照[进一步调研](#进一步调研)里的问题。

## 类型

### 1. git 托管平台自带跟踪器

内建在 git 托管平台里的跟踪器，所以工单、分支和 PR 共用一个产品、一套权限模型和一个身份。工厂在规模小、团队本来就生活在 git 托管平台上，或仓库是公开的时候选它。这就是“全在 GitHub 上”的设计：git 托管平台的 CI 无需任何胶水就填了编排器槽位。label 是靠得住的路由，因为状态活在另一块看板上。外部开发者在哪里有代码就往哪里提；非开发者需要账号，所以一个反馈按钮通过 API 提交。自托管 git 托管平台会把跟踪器一起带着。

- [GitHub Issues](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents)：默认选择；为 Copilot、Claude 和 Codex 提供 assign-to-agent。
- [GitLab Issues](https://about.gitlab.com/blog/how-to-use-a-work-item-created-trigger/)：从 work item 触发的 Duo Agent Platform 流程。
- [Forgejo](https://forgejo.org/2026-10-release-v17-0/)：自托管，兼容 Actions。

核实：哪些 assign-to-agent 功能仍是 preview、哪些档位包含它们；原生 agent 会读后续评论，还是只读被指派那一刻的工单（截至 2026-10，Copilot 只在被指派时读一次）。

### 2. agent 原生的开发跟踪器

面向软件团队的独立 SaaS 跟踪器，把 agent 当作一等受派人，自带 agent API 和自己的编码 agent。工厂在产品、支持或设计人员来安排工作时选它，团队本来就生活在那里时也选它，或者想要精致的分诊与规划视图时选它。这就是“Linear 工单”的设计。状态和工作流是一等的，所以“移到 Ready”是一个干净的触发器。agent 以应用用户的身份出现，由人来委派，运行可以把进度流进工单里。这一类的原生 agent 是所有类型里最深的，所以它也能部分填掉编排器和运行机两个槽位。

- [Linear](https://linear.app/developers/agents)：最像 agent 的跟踪器。
- [Jira](https://support.atlassian.com/jira-software-cloud/docs/collaborate-on-work-items-with-ai-agents/)：状态触发的 agent；适合已经在用 Atlassian 的组织。
- [Shortcut](https://www.shortcut.com/help/integrations/using-ai-agents)：指派一个 story，或在评论里 @ 一个 agent。
- [YouTrack](https://www.jetbrains.com/youtrack/)：workflow 即代码；可自托管。

核实：agent API 的状态（截至 2026-10，Linear 的还是 developer preview）；原生 agent 运行如何计量和定价；agent 席位费；agent webhook 的确认时限；哪个档位解锁面向客户表单；自托管版本的停止支持日期。

### 3. 开源的开发跟踪器

可以在自己的基础设施上跑的 Linear 式跟踪器，旁边还有一个云版本。工厂在数据要留在内部（气隙、受监管）时选它，或者用户想一边买一边读并修改跟踪器的源码时选它。按状态、label 和自定义属性路由，用法和类型 2 大致相同；原生 agent 更年轻一些。

- [Plane](https://developers.plane.so/dev-tools/agents/overview)：类 Linear；每个应用一个 bot 用户；agent 在评论里回复。
- [Huly](https://github.com/hcengineering/huly-selfhost)：一体化工作区，带 GitHub 双向同步；运维起来是一套很重的技术栈。
- [OpenProject](https://www.openproject.org/)：成熟、经典的项目管理。

核实：agent 功能的状态（截至 2026-10，Plane 的还在 beta）；哪个版本带访客角色和收集表单；许可证；自托管技术栈的运维成本。

### 4. 通用工作工具

工作管理或文档工具，它的数据库或任务列表兼作跟踪器。工厂在它服务一支本来就生活在那里的非工程团队时选它，或者工单主要是内容、运营或调研而非代码时选它。表单是它的强项：谁有链接谁就能提交工单。路由靠灵活的数据库属性，所以每家工厂都发明自己的 schema。开发者上下文（diff、PR）在 git 托管平台上一点即达。仅 SaaS。

- [Notion](https://www.notion.com/help/custom-agents)：数据库即跟踪器；agent 在数据库变更时触发。
- [Asana](https://asana.com/product/ai/ai-teammates)：AI Teammates 接收指派的任务。
- [ClickUp](https://clickup.com/brain/cloud-agents)：Cloud Agents 在任务会话里回一个 PR。
- [Trello](https://developer.atlassian.com/cloud/trello/guides/rest-api/webhooks/)：看板和列表；webhook 加 Butler 自动化。

核实：webhook 的延迟和粒度（截至 2026-10，Notion 会批量处理内容更新，晚一两分钟才到）；哪个档位包含 agent。

### 5. 仓库原生的跟踪器

工单以文件形式存在仓库里（JSONL、Markdown），agent 通过 CLI 或 MCP server 编辑它们，像代码一样合并。工厂在一个开发者本地驱动 agent、想把计划放进 git 时选它，或者把它当作一次运行的工作记忆、放在真跟踪器旁边时选它。往 git 托管平台 push 是唯一的触发器，所以编排器要 diff 文件才知道变了什么。身份是 git 托管平台的。外部提交靠一次 commit 或 PR，是所有类型里最弱的，所以一旦有别人来提工单，工厂就升级到 git 托管平台自带跟踪器。

- [Beads](https://github.com/steveyegge/beads)：JSONL 加依赖追踪，于是一次运行能挑出下一张没被阻塞的工单。
- [Backlog.md](https://github.com/MrLesk/Backlog.md)：Markdown 任务，带看板视图和 MCP server。

### 6. 自建

工厂自己的应用把工单存在自己的数据库里，通常就在编排器旁边。这就是“自有跟踪器”的设计。工厂在跟踪器*就是*产品时选它（一个内部平台、一个面向客户的支持工厂），或者没有现成模型合适时选它。触发器变成函数调用；下面问题里的每一条特征都变成要写、要维护的代码，这就是为什么这个 skill 偏向买。一个带 webhook 的 [Airtable](https://airtable.com/developers/web/api/webhooks-overview) base 是半成品式的折中。

## 进一步调研

用这些问题核对每个候选。它们决定这个槽位：

- **触发器**：哪些工单变化（创建、打 label、状态移动、被指派、被评论、被 @）会发出 webhook 或事件，让编排器把它变成一次运行？多快、多细？
- **路由**：一次运行能读哪些 label、状态或字段来知道自己是哪一类（探索、实现、返工）？
- **会话**：人能在评论里回答 agent 吗，那条回复会触发下一次运行吗？
- **身份**：有没有 API 加一个 bot 身份，让运行以自己身份行事、让人分得清 agent 和同事？bot 要占一个席位吗？
- **原生 agent**：工单能直接指派给 agent 吗？哪些 agent、在哪个档位、怎么计量？它读什么：被指派那一刻的工单，还是整个会话？
- **外部提交**：工单来源或客户如何创建工单：表单、邮件、聊天、API？哪个档位解锁它？
- **托管**：仅 SaaS，还是可自托管，在哪种许可证之下？

答案在原始出处里：API 和 webhook 参考（事件列表、payload、投递与重试规则）、agent 或应用开发者文档、定价页和档位对比表，以及 changelog 或 release notes。优先看这些，而不是博客文章和对比网站。

最先过时的：agent 功能及其 preview 或 beta 状态、agent 的计量与额度价格、agent 和表单的档位开放情况、速率限制，以及自托管版本被收购、关停和停止支持的日期。webhook 事件列表和路由模型变化很慢。

## 长期有效的坑

依赖每一条之前，先确认它仍然成立：

- **GitHub 的 `GITHUB_TOKEN` 陷阱**：用默认 `GITHUB_TOKEN` 做的改动不会触发新的 workflow 运行。一次运行若想靠给工单打 label 或评论来触发下一次运行，就得通过 GitHub App token 行事。
- **指派时的上下文**：有些原生 agent 只在被指派时读一次工单，所以后续上下文要放到 PR 上。
- **agent webhook 期待快速确认**：编排器立刻确认，之后再启动运行。
- **通用工作工具里的批量 webhook** 到得晚；需要及时运行的工厂就改在属性变化上触发，或换一种类型。
