# 防止 sub-agent 递归进入 skill

skill 不增加防止 sub-agent 递归调用 skill 或生成嵌套 agent 的护栏（一个 `/code-review` sub-agent 再次调用 `/code-review`，一个 `/research` agent 又生成一个 agent）。要求加叶子 agent 指令、深度限制或「不要调用本 skill」这类文字，超出范围。

## 为什么超出范围

阻止无限 subagent 循环应当是 harness 的责任，不是 skill 的。harness 决定 sub-agent 能触达哪些工具和 skill、嵌套能有多深，在那里设一个限制就一次对所有 skill 生效。写进某一个 skill 散文里的护栏只覆盖那个 skill，每次运行都要花 token，而且仍然取决于模型是否选择遵守。

如果 sub-agent 递归或无限扩散，请向 harness 报告。

## 以往请求

- #530：「research skill：生成的背景 agent 可以递归再生成另一个 agent（不受控的嵌套）」
- #573：「code-review 的 sub-agent 递归调用 /code-review 并扩散」（PR #1186「code-review: make the Standards and Spec sub-agents leaf reviewers」，已关闭）