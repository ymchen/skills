# 为了避开 harness 内置命令而重命名 skill

不会因为某个 harness 内置了同名命令或 skill（`/prototype`、`/research`、`/code-review` 等）就改 skill 名。要求重命名 skill 或加别名以避开冲突，超出范围。

## 为什么超出范围

harness 一直在加内置项，而且每家挑自己的名字。每次有 harness 撞上我们已在用的名字就重命名，等于在 Claude Code、Copilot、Devin 等等之间追一个移动靶，而且每次都打断用户的肌肉记忆、打断 skill 之间的每一处交叉引用。

harness 如何解析两个同名东西，是 harness 的行为，不是 skill 的。无论哪种情况，skill 文本都是对的。

在 Claude Code 里，最省事的修法是把内置项关掉：在 `~/.claude/settings.json` 里设置 `"disableBundledSkills": true`。这样每个名字只指向一个 skill，包括我们的某个 skill 用裸名字调用另一个 skill 的时候。

否则就走带命名空间的调用。Claude Code plugin 把每个 skill 都挂在 plugin 名下暴露，所以你总能显式触达我们的：

```
/mattpocock-skills:research
/mattpocock-skills:code-review
```

如果你是用 skills.sh 装的，文件归你：改文件夹名和你那份里的 `name:` 字段即可。

如果某个 harness 完全不给触达带命名空间或已重命名 skill 的办法，请向该 harness 报告。

## 以往请求

- #423：「/code-review 盖住了 Claude Code 自己的 review skill」
- #483：「/code-review 与 Claude Code 内置命令重名」
- #857：「重命名 research skill 以避免与 Copilot 内置的 /research 命令冲突」
- #1019：「简写 `/prototype` 与 Claude Code 隐藏的新内置 skill `/prototype` 冲突」
- #1037：「skill 名与 devin cli 的内置命令重叠」