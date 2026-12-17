# 运行机

> 调研于 2026-10，不保证仍然最新。用它摸清方向，然后自己调研当前的选项：产品、价格、限制和 beta 变化很快。

运行机是**一次性的**：每次运行都从一台全新的机器开始，走后什么都不留。有五种类型可以填这个槽位。它们的主要差别在于谁拥有 agent loop、谁拥有机器：

| 类型 | agent loop | 机器 | 还填什么 |
| --- | --- | --- | --- |
| CI 运行机 | 你自己的，在 CI job 里 | CI 厂商的，或你自己的 | 编排器、可观测性平台 |
| MicroVM API | 你自己的，在编排器里或运行机上 | 提供方的 | 无 |
| 打包式 agent 平台 | 厂商的 | 厂商的 | 编排器的一部分、可观测性平台 |
| 自带 worker | 厂商的 | 你自己的 | 编排器的一部分、可观测性平台 |
| 自己的 VPS 或容器 | 你自己的 | 你自己的 | 无 |

运行机是按运行来选的：评审运行用便宜的 CI 运行机、实现运行用 microVM，是正常的设计。

## CI 运行机

每个 CI job 一台全新的 VM 或 pod，由 git 托管平台自己的 workflow 引擎启动；agent CLI 是 job 里的一个步骤。编排器用一个 workflow 触发器（issue、PR、定时、手动触发）启动运行，一个并发组让同一张工单不会同时跑两个运行。托管运行机天生就是一次性的；自托管运行机靠 ephemeral 模式做到：每个 job 一个 pod，用完即删。成本按分钟计。

**什么时候选它**：git 托管平台是 GitHub 或 GitLab，且所有触发器都是 git 托管平台事件或时钟：workflow 文件就是编排器，运行页面就是可观测性平台，于是一个产品填了三个槽位。

起点：
- [GitHub Actions](https://docs.github.com/en/actions/reference/limits)：全 GitHub 工厂的默认选择；[价格](https://docs.github.com/en/billing/reference/actions-runner-pricing)。
- [Claude Code GitHub Action](https://code.claude.com/docs/en/github-actions)：把 Claude Code 当作一个 workflow 步骤。
- [GitLab hosted runners](https://docs.gitlab.com/ci/runners/hosted_runners/linux/)：每个 job 一台 ephemeral VM。
- [Actions Runner Controller](https://docs.github.com/en/actions/concepts/runners/actions-runner-controller)：自托管，在用户自己的 Kubernetes 上每个 job 一个 ephemeral pod。

## MicroVM API

一次 SDK 调用在大约一秒内创建一个隔离的 microVM（厂商称之为“sandbox”）；编排器往里 exec 命令，或在里面启动一个 agent CLI。成本按 vCPU 和 RAM 的秒数计。编排器为每次运行创建一个，结束时杀掉，并设置超时兜底。提供方也卖持久化（暂停/恢复、快照、磁盘）；工厂把它当缓存用，而跨运行要保留的记忆放在工单跟踪器、git 托管平台和编排器里。

**什么时候选它**：工厂有自己的编排器（一台服务器、一个队列），想要大量短时、并行的运行，且不想管理机器。比较时看最大运行时长、并发上限，以及等待模型的时间是否计费：截至 2026-10，Vercel 只计活跃 CPU，所以在那里等模型的时间几乎免费。

起点：[E2B](https://e2b.dev/pricing)、[Daytona](https://www.daytona.io/pricing)、[Modal Sandboxes](https://modal.com/docs/guide/sandboxes)、[Vercel Sandbox](https://vercel.com/docs/vercel-sandbox/pricing)。

## 打包式 agent 平台

一个自带运行机的托管编码 agent：厂商为每次运行准备一台全新的 VM 或容器，在那里跑自己的 agent loop，然后推一个分支或 PR。只有分支会留下来。运行从 git 托管平台或工单跟踪器里的 @ 提及或指派、一条聊天消息、一个定时任务或一次 HTTP 调用开始，所以这个平台填了编排器的很大一部分；它的 transcript 视图填了可观测性平台。成本折进席位费或订阅里，或按运行收费。

**什么时候选它**：用户想要最少的活动部件，并且愿意用那家厂商的 agent。确认它的触发器覆盖用户的工单跟踪器。

起点：
- [Claude Code cloud](https://code.claude.com/docs/en/claude-code-on-the-web)，配 [scheduled tasks](https://code.claude.com/docs/en/routines) 来做 cron、API 和 GitHub 事件触发器。
- [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview)：API 优先；针对一个 environment 创建运行并流式接收事件。
- [Codex cloud](https://developers.openai.com/codex/cloud)：每个任务一个容器。
- [Copilot coding agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent)：把 issue 指派给 Copilot；它的运行机就是一个 GitHub Actions 运行机。

## 自带 worker

打包式平台保留自己的 agent loop 和自己的运行队列，但工具调用在用户自己托管的 worker 上执行。worker 主动向外轮询厂商、认领一次运行、执行它，然后退出：和自托管 CI 运行机是同一种形状。一次性是用户的责任：把 worker 跑在 Kubernetes 或某个 MicroVM API 之下，让每次运行拿到一块全新的磁盘。成本是厂商的席位费或用量费，加上用户自己的机器。

**什么时候选它**：用户想要打包式 agent，但运行必须能访问私有网络、把数据留在用户自己的机器上，或使用定制硬件。

起点：[Claude Code self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments)、[Cursor self-hosted pool](https://cursor.com/docs/cloud-agent/self-hosted-pool)、[ARC 上的 Copilot coding agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment)。

## 自己的 VPS 或容器

一台用户租用或自有的机器，每次运行一个全新的容器（或机器）：机器可以活好几个月，容器只活一次运行。最大运行时长就是编排器设的截止时间。一次性来自 `docker run --rm`、带 `ttlSecondsAfterFinished: 0` 的 Kubernetes Job，或结束时销毁的机器；每个缓存都放在下次运行视为可选的路径上。成本是每月固定，或运行期间按秒计。

**什么时候选它**：运行很长、很稳定或很重，每小时成本占主导，或者已经有一台服务器在跑编排器。

起点：[Fly Machines](https://docs.fly.io/machines/overview)（[价格](https://docs.fly.io/about/pricing)）、[Hetzner Cloud](https://www.hetzner.com/cloud/) 加 Docker、[Kubernetes Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/)。

## 进一步调研

### 决定这个槽位的问题

拿着工厂的运行情况，用下面这些逐条核对每个候选：

1. **编排器如何启动一次运行？** 一个 workflow 触发器、一次 SDK 调用、一次 @ 提及、一次 HTTP 调用，或一个由 worker 认领的厂商队列。它和设计里已经点名的编排器对得上吗？
2. **最大运行时长和并发上限是多少？** 按档位找出默认超时和上限，以及撞到上限时会怎样。把它们和设计里最长的运行、最忙的突发放在一起看。
3. **成本是什么形状？** 按分钟、按 vCPU 和 RAM 的秒数、只算活跃 CPU、按运行、按席位，或每月固定。等模型的时间计费吗？模型 token 含在价格里还是另算？
4. **一次性是怎么做到的？** 默认就是全新、一个 ephemeral 标志，或编排器自己负责拆除。有哪些持久化功能，设计能不能把它们限定在缓存上？
5. **一次运行能访问什么？** 私有网络访问、出站防火墙或白名单、密钥如何到达运行机，以及还有谁能读到它们。
6. **它还填了哪些槽位？** 把它能读的触发器算作编排器的覆盖，把它的运行页面或 transcript 算作可观测性平台的覆盖。

### 答案在哪里

- 厂商的**限制或配额页**和**定价页**，而不是落地页。
- **SDK 或 API 参考**里创建调用那部分：它的超时、生命周期和网络参数。
- **安全或网络文档**里关于防火墙、白名单和密钥处理的部分。
- **changelog 或 release notes** 里的 beta、preview 和 GA 状态，以及按档位开放的情况（Team、Enterprise）。
- CI 运行机还要看 git 托管平台的**计费文档**。

### 什么最快过时

- **价格和免费额度。** 截至 2026-10，GitHub 曾宣布对自托管运行机按分钟收费，随后推迟了。
- **beta、preview 和早期访问状态**，以及哪些档位解锁某个功能。截至 2026-10，Claude Managed Agents 和 Claude Code self-hosted environments 都还在 beta。
- 各档位的**默认超时和最大运行时长**。
- 打包式平台上的**触发器集成**：哪些工单跟踪器和聊天工具能启动运行。
- **启动时间**，那是厂商的说法；如果重要就自己测。

上面的类型特征（谁拥有 loop、谁拥有机器、填哪些槽位）变化很慢；信它们，而不是这里的任何数字。
