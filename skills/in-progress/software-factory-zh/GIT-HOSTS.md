# Git 托管平台

> 调研于 2026-10，不保证仍然最新。用它摸清方向，然后自己调研当前的选项：产品、价格、限制和 beta 变化很快。

## 类型

### 一体化平台

把 git 托管平台与工单跟踪器、充当编排器的 CI 系统以及托管运行机打包在一起，共用一条事件流和一套权限模型。一个产品就能填满 git 托管平台、工单跟踪器、编排器和运行机，它的 CI 运行页面也常常覆盖可观测性平台。每个 PR、评审、标签和检查事件既是 webhook，也是原生触发器，所以这一类的触发器目录最丰富。

**什么时候选它**：工厂起步规模小、代码已经在那里，或用户想要一张账单、一次登录。这是 [SKILL.md](SKILL.md) 里的 “All on GitHub” 设计。厂商也自带 agent，它们要么与用户自己的运行竞争，要么作为其中之一嵌进来。

- [GitHub](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)：默认选项；Issues、Actions、Apps 和最大的集成生态。
- [GitLab](https://about.gitlab.com/pricing/)：issue、合并请求、CI/CD 和 runner 都在一个产品里，可 SaaS 或自管理。

### 套件式 git 托管平台

作为更大套件的一个模块出售的 git 托管平台，其工单跟踪器是并列的产品（Jira、Azure Boards），通过链接和 webhook 相连。跟踪器事件走在第二条事件流上，所以编排器要拼接两个事件源。

**什么时候选它**：组织已经在跑这套套件，团队日常就生活在 Jira 或 Azure Boards 里。工厂把那个跟踪器继承为它的人机接口。

- [Bitbucket Cloud](https://support.atlassian.com/bitbucket-cloud/docs/api-request-limits/)：Atlassian 的 git 托管平台，与 Jira 和 Bitbucket Pipelines 搭配。
- [Azure DevOps (Azure Repos)](https://learn.microsoft.com/en-us/azure/devops/integrate/concepts/rate-limits)：Repos、Boards、Pipelines 和 Entra 身份都在一个组织里，所以它填满全部四个槽位。
- [AWS CodeCommit](https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/)：一个裸 git 托管平台，带 IAM 身份；把它和外部跟踪器、CI 搭配。

### 自托管 git 托管平台

用户在自己基础设施上运行的 git 托管平台，通常和编排器、运行机在同一个网络里。运营者自己设定限流，所以天花板就是硬件。它填充的每个槽位，升级、备份和正常运行时间都由用户负责。

**什么时候选它**：代码必须留在本地或气隙环境，用户想要零按席位成本，或 SaaS API 预算卡住了一个繁忙的工厂。Forgejo 和 Gitea 适合小团队，自带 issue 并捆绑兼容 GitHub Actions 的 CI；GitLab self-managed 和 GitHub Enterprise Server 适合组织，并保留它们的 Apps 和服务账号。

- [Forgejo](https://forgejo.org/2026-10-release-v17-0/)：社区治理，轻量，带 Forgejo Actions。
- [Gitea](https://about.gitea.com/)：轻量，带 Gitea Actions；也出售托管版。
- [GitLab self-managed](https://about.gitlab.com/install/) 和 [GitHub Enterprise Server](https://docs.github.com/en/enterprise-server@latest)：完整平台，跑在用户自己的基础设施上。

### 评审优先与去中心化的 git 托管平台

评审模型偏离分支加 PR 形态的 git 托管平台：带投票标签的逐提交 patchset，或在用户运行的节点之间联邦的仓库。多数工厂工具假定 PR，所以要预计会自己写更多胶水。在 Gerrit 里，一次自动检查运行用机器人账号投 `Verified`，人类投 `Code-Review`。

**什么时候选它**：用户团队已经这样评审，或比起生态更看重联邦。

- [Gerrit](https://www.gerritcodereview.com/)：带标签投票的 patchset 评审；Android 和 Chromium 的模式。
- [Tangled](https://blog.tangled.org/ci/)：建在 AT Protocol 上的 git 托管，带 stacked PR 和自己的 CI runner。

### agent 原生 git 托管平台

围绕 agent 作为主要作者而构建的新 git 托管平台：高提交吞吐量、用服务端读取代替 clone，还有按 agent 的归属。整个类型还很早期（截至 2026-10），所以关卡和限流可能尚未公布：去问厂商。

**什么时候选它**：工厂要对一个大仓库跑很多并发的运行，克隆时间或 API 限制成了主导。先在一个仓库的镜像上试点一个，保留 GitHub 作为回退。

- [Cursor Origin](https://cursor.com/origin)：出自 Graphite 团队，带 GitHub 同步和已签名的 PR、评审和 push webhook。
- [GitLab next-gen SCM](https://about.gitlab.com/blog/gitlab-next-gen-scm/)：重建的 GitLab 后端，带免 clone 的 agent API。

### 供运行使用的 git 存储

无头、API 优先的 git 仓库，可以成千上万地创建：分支、提交和 diff，没有 PR、评审或关卡。它们只填这个槽位的一半，每个仓库的短期 token 在每次运行时签发。

**什么时候选它**：运行需要廉价的每次运行临时仓库或 fork（每张工单一个 fork、agent 的工作状态），而 PR 最终还会落到上面某一类完整 git 托管平台上。

- [Cloudflare Artifacts](https://www.cloudflare.com/product/artifacts/)：Workers 上兼容 git 的存储；每个任务 fork 一个基线。
- [Pierre code.storage](https://code.storage/docs)：白牌 git API，带临时分支。

## 进一步调研

用这些问题逐一检查每个候选：

1. **触发器**：哪些事件（PR 打开、push、评审提交、标签添加、检查完成）以 webhook 到达编排器，投递是否签名？
2. **身份**：一次运行能否以专用的机器人或 app 身份行动？这能让运行可归属，让一次自动评审运行可以批准另一个身份撰写的 PR，也决定一次运行自己的 push 会不会触发下一次运行。
3. **关卡**：必需检查、必需审批和分支保护在用户的套餐和仓库可见性下是否可用，机器人能否进入绕过名单？
4. **限流**：每个运行机上的每次运行共享多少 API 预算，按什么单位（安装、token、用户、工作区），如何扩展？
5. **填充的槽位**：同一个产品覆盖了工单跟踪器、编排器、运行机和可观测性平台中的哪几个？

去一手来源找答案：REST API 和 webhook 参考、限流页面、定价与套餐对比页面、访问令牌或 app 文档，以及 changelog 或发布说明。

最快过时的是：beta 和 preview 状态（整个 agent 原生和 git 存储类型都算）、限流数字、哪个套餐解锁关卡，以及收购、关停和重新开放之后的可用性。例如截至 2026-10，AWS CodeCommit 已重新向新客户开放，Bitbucket Data Center 只以和 Cloud 绑定的混合许可出售。

## 长期有效的坑

在设计依赖每一条之前，先验证它仍然成立。

- **GitHub `GITHUB_TOKEN` 会终止链条。** 由内置 Actions token 引起的事件不会启动新的 workflow run（`workflow_dispatch` 和 `repository_dispatch` 除外），所以拿它 push 的一次运行会悄悄掐断下一次运行。从第一天起就给运行一个 GitHub App 身份。
- **关卡往往在付费套餐后面。** 截至 2026-10，私有仓库上的 GitHub rulesets 需要 Pro、Team 或 Enterprise，GitLab 的批准规则需要 Premium，强制执行的 Bitbucket 合并检查需要 Premium。
- **限流按身份计算，机器人的类型会改变它。** 截至 2026-10，一个 GitHub App 安装获得 5,000 次请求/小时，而 `GITHUB_TOKEN` 是 1,000 次；Bitbucket 用户 token 保持基础速率，访问令牌则随规模提升；Azure DevOps 会按机器人的访问级别提高它的预算。
- **套件式跟踪器意味着两条事件流。** 编排器要自己拼接 git 托管平台和工单跟踪器的事件。
