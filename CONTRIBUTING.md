# 贡献指南

每个 issue 都要按 [`SCOPE.md`](./SCOPE.md) 里的标准来判断，请先读它。

## 各类请求该去哪里

| 你手上是 | 去哪里 |
| --- | --- |
| 某个 skill 的 bug | [Bug issue](https://github.com/ymchen/skills/issues/new?template=bug.yml) |
| 对现有 skill 的改动 | [Idea 或反馈 issue](https://github.com/ymchen/skills/issues/new?template=idea.yml) |
| 一个问题，或「我要怎么做…？」 | [Discussions: Q&A](https://github.com/ymchen/skills/discussions/categories/q-a) |
| 新 skill 的想法，或想捐一个 skill | [Discussions: Ideas](https://github.com/ymchen/skills/discussions/categories/ideas) |
| 想要支持别的 harness 或 issue tracker | 先读 [`.out-of-scope/`](./.out-of-scope)，再到 [Discussions: Ideas](https://github.com/ymchen/skills/discussions/categories/ideas) |

Pull request 只对协作者开放，所以请用 issue 描述修复方案。

本仓库是上游 [`mattpocock/skills`](https://github.com/mattpocock/skills) 的简体中文译本。译文本身的错误（错译、漏译、术语不一致、中文不自然）请直接开 issue，标明对应的文件路径。

## 用 AI 写的 issue

欢迎 agent 帮忙，但 issue 是你发的，所以责任在你：

- **一个 issue 只讲一个问题。** 一次会话里发现几件事，就开几个 issue，或者都不开。
- **要短。** 一屏放不下就删。
- **复现在前。** 展示问题的步骤放在任何分析之前。
- **不要粘贴规格文档。** 不要贴完整方案、计划或重写过的 `SKILL.md`。描述问题就好，修复方案由我们设计。
- **不要贴你自己项目里的 issue。** 如果你的 agent 把你自己项目的规格或任务发到这里，说明它找错仓库了。在你的项目里运行 `/setup-matt-pocock-skills-zh`。