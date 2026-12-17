# 通过 harness 原生提问工具做 grilling

grilling 会话（`/grilling`、`/grill-me`、`/grill-with-docs`，以及其他 skill 内部的 grilling）以普通聊天文本提问。要求把它们改走 harness 内置的提问 UI（Claude Code 的 `AskUserQuestion`、宿主提供的「question tool」、结构化或批量问卷模式），超出范围。

## 为什么超出范围

skill 是与 harness 无关的文本。它们跑在 Claude Code、Codex、Copilot、Cursor 以及 skills.sh 能装进去的任何地方，而每个 harness 的提问工具都不同，或者根本没有。在 skill 里点名某一家的工具，意味着要么在每个 grilling skill 里加一个 harness 专用分支，要么这个 skill 只在一个地方能正常工作。

提问 UI 还会改变 grilling 本身。结构化选择器把模型推向带预设答案的选择题，而 grilling 要的恰恰相反：由你用自己的话回答的开放问题，一次一个决策分支。我试过 `AskUserQuestion` 那套 UI，不想要它进这些 skill。

如果你偏爱自己 harness 的提问工具，就在你自己的 `CLAUDE.md` / `AGENTS.md` 里说明（「grilling 时通过 AskUserQuestion 提问」）。那是一行、按用户走的偏好，不需要共享的 skill 知道它。

## 以往请求

- #19：「grill-me：并不总是用 question tool」
- #643：「提案：grilling 会话期间用 AskQuestion 做结构化输入」
- #840：「grilling 会话使用宿主的 question tool」
- #1107：「Grilling 开箱不使用 Agent 的原生问答工具」
- #1152：「提案：为批量 grilling 提供实验性的 HTML 问卷模式」