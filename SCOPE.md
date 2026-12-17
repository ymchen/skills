# 范围

这个仓库是我每天在用的 skills 集合。它是经过筛选的：欢迎提想法，但每个想法都要按下面的标准来判断。Issue 用来跟踪 skills 的改动，问题和讨论请到 [GitHub Discussions](https://github.com/ymchen/skills/discussions)。

本仓库是上游 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的第三方简体中文译本。译文错误的 issue 同样按下面的标准判断，只是把「观察到的失败」换成「观察到的错译或漏译」。

## 标准

一个 idea 或反馈 issue 只有在**同时**满足下面两部分时才保持开放：

1. **观察到的失败。** 它描述了一次真实会话里出错的事：你运行了什么、skill 做了什么、你期望什么。假设性的改进（「如果…会更好」）不满足这一条。
2. **符合理念。** 它不落入 [`.out-of-scope/`](./.out-of-scope/) 或以往被拒的内容，也不是一个配置选项、某个 harness 的分支，或为了迎合某个人工作流的微调。那些属于你自己的 `CLAUDE.md` / `AGENTS.md`，或者一个 fork（skills.sh 给你的就是可编辑副本）。

大小无关紧要：改一个词和重写要过同一道关。reaction 和 +1 评论不算数。

## 按 bucket 区分

- **`engineering/`、`productivity/`、`in-progress/`**：适用上面的标准。
- **`misc/`**：冻结、不再维护。每个 issue 都会被关闭。见 [`frozen-misc-skills.md`](./.out-of-scope/frozen-misc-skills.md)。
- **新 skill**：提案和贡献都已关闭。如果某个行为可以由现有 skills 组合出来，就不会新增 skill。见 [`new-skills.md`](./.out-of-scope/new-skills.md)。

## 已有结论

[`.out-of-scope/`](./.out-of-scope/) 里每个文件记录一个被拒的想法和原因。开 issue 前先读：

- [`frozen-misc-skills.md`](./.out-of-scope/frozen-misc-skills.md)
- [`harness-name-collisions.md`](./.out-of-scope/harness-name-collisions.md)
- [`mainstream-issue-trackers-only.md`](./.out-of-scope/mainstream-issue-trackers-only.md)
- [`native-question-tool.md`](./.out-of-scope/native-question-tool.md)
- [`new-skills.md`](./.out-of-scope/new-skills.md)
- [`question-limits.md`](./.out-of-scope/question-limits.md)
- [`setup-skill-verify-mode.md`](./.out-of-scope/setup-skill-verify-mode.md)
- [`subagent-recursion.md`](./.out-of-scope/subagent-recursion.md)

## 判断不清的 issue

无法按标准判断的 issue 会得到一轮提问和 `needs-info` 标签。14 天内报告人没有回复就关闭。被拒的 issue 以「not planned」关闭。