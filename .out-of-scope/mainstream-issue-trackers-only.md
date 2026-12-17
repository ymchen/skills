# Issue tracker 集成：只支持 GitHub、GitLab 与本地 markdown

`setup-matt-pocock-skills` 只为一流支持三种 issue tracker，对应 `skills/engineering/setup-matt-pocock-skills/` 里的三份种子模板：

- **GitHub**（`issue-tracker-github.md`，通过 `gh`）
- **GitLab**（`issue-tracker-gitlab.md`，通过 `glab`）
- **本地 markdown**（`issue-tracker-local.md`，文件放在 `.scratch/` 下）

为其他任何 tracker 增加一流后端，超出范围。包括 Jira、Linear、Azure DevOps、Trello、YouTrack，以及新的面向 agent 的 tracker。

## 为什么超出范围

每个 issue tracker 后端都会把某种 CLI 形态硬编码进 skill（命令、参数、输出解析）。每个新后端都是永久的维护面：它必须随工具 CLI 的演进一直能用，必须一直对着 `/to-spec`、`/to-tickets`、`/triage` 等等做测试。我用 GitHub，所以那是我真能维持正确的后端。GitLab 形态接近，可以顺带搭上，而本地 markdown 完全不需要 CLI。

流行度不改变这一点。Jira 用得广、也有官方 CLI（`acli`），它依然拿不到模板：那是一个我不跑的后端，有它自己的链接语义、工作流状态和 CLI 怪癖要一直测。成本落在我身上，跟这个工具是否主流无关。

其他所有 tracker 都走 `/setup-matt-pocock-skills` 里的 **Other** 选项：你用一段话描述自己的工作流，skill 把它以散文形式记进 `docs/agents/issue-tracker.md`。那个文件归你。如果你打磨出了一套能用的 Jira 或 Linear 工作流，放进你自己的仓库或发布出去，再让 setup 指向它。

## 以往请求

- #99：「把 dex 加为 issue tracker 后端」（提出请求时 dex 大约三个月大、约 300 星）
- #258：「通过 Rovo MCP 把 Jira 加为一流 issue tracker」
- #1137：「通过 Atlassian 官方 CLI（`acli`）把 Jira 加为一流 issue tracker」