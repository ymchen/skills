# 新 skill 的提案与贡献

本仓库不接受新 skill 的提案或贡献，包括那些带着现成分支或 fork 来的。

## 为什么超出范围

这个目录是我自己每天在用的那套 skill，而且是刻意做小的。每个 skill 都是永久的维护面：它要与其他 skill 同步、与文档页同步、与 `ask-matt` 的路由图同步、与 plugin manifest 同步。skill 越短越少，维持正确的成本就越低。

我对自己想法用的规则，在这里同样适用：如果某个行为可以由现有 skill 组合出来，它就不会得到一个新 skill。多数提案都是用 grilling、`to-spec`、`to-tickets`、`implement` 等拼出来的特定工作流，而这种组合应该待在你自己的 prompt 或你自己的 skill 里。

非常欢迎你自己发布 skill。skills.sh 让这件事很直接，这里也不需要知道它。

这一条只针对**新** skill。现有 skill 里的具体失败，照 [`SCOPE.md`](../SCOPE.md) 里的标准判断，与任何其他 issue 一样。

## 以往请求

- #101：「有没有 skill 能为棕地代码库迭代地建 CONTEXT.md（和 ADR）？」
- #414：「加一个 `handoff-to-pro` skill，为外部前沿聊天模型生成一次性 prompt」
- #727：「新 skill - teach pr」
- #1051：「贡献已就绪：/red-team，来自 #633 的可选实现前规格评审」
- #1166：「Skill 提案：productivity 用的 agent-chat-ux（fork 上分支已就绪）」