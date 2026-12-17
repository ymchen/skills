# 对 `misc/` 下 skill 的改动

`skills/misc/` 下的 skill（`git-guardrails-claude-code`、`migrate-to-shoehorn`、`scaffold-exercises`，以及任何落到那里的东西）处于冻结状态。针对它们的 bug 报告、功能请求和 PR 都会被关闭。

## 为什么超出范围

`misc/` 是「我留着但很少用」的 skill 的去处。它们不是 promoted：不进 Claude Code plugin，没有文档页，我也不是每天在跑它们，所以既判断不了某个修复对不对，也发现不了某个修复弄坏了别的东西。按 promoted skill 的标准维护它们，成本与维护一个 promoted skill 相同，而使用量只是零头。

它们留在仓库里、不再维护，因为它们对某些人来说照原样还能用。如果某个对你不可用，用 skills.sh 装上然后修你自己那份：文件归你编辑。

如果某个 `misc/` skill 之后被提升回 `engineering/` 或 `productivity/`，从那一刻起它重新进入范围。

## 以往请求

- #14：「setup-pre-commit/SKILL.md 里可能有拼写错误」
- #301：「`block-dangerous-git.sh` 可以被任何 git 全局选项绕过（例如 `git -C <dir> push`）」
- #465：「git-guardrails-claude-code 的文档没讲清它相比 Claude Code 内置 deny 规则的优势」
- #898：「git-guardrails-claude-code：没有 jq 时 hook 会 fail open，而且漏掉常见的 git 写法」