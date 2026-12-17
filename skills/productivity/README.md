# Productivity

通用工作流工具，不限于代码。这是 [mattpocock/skills](https://github.com/mattpocock/skills) 的简体中文译本，每个 skill 都有对应的 `-zh` 版本。

英文原文保留在每个 `-zh` 目录的同级目录中，需要对照时可以直接打开。

## User-invoked

只有你输入名称时才能触达（Claude Code：`disable-model-invocation: true`；Codex：`agents/openai.yaml` 中的 `policy.allow_implicit_invocation: false`）。

- **[grill-me-zh](./grill-me-zh/SKILL.md)** - 围绕计划或设计持续追问，直到 design tree 的每个分支都被解决。（英文原文：[grill-me](./grill-me/SKILL.md)）
- **[handoff-zh](./handoff-zh/SKILL.md)** - 把当前对话压缩成 handoff document，让另一个 agent 可以继续。（英文原文：[handoff](./handoff/SKILL.md)）
- **[teach-zh](./teach-zh/SKILL.md)** - 使用当前目录作为 stateful teaching workspace，在多个 sessions 中教用户一个新 skill 或概念。（英文原文：[teach](./teach/SKILL.md)）
- **[to-questionnaire-zh](./to-questionnaire-zh/SKILL.md)** - 把一个你自己答不了的 decision 变成一份 Markdown questionnaire，交给唯一能回答它的人：异步填写，或在一次会议里一起完成。它追问的是“发送”本身（发给谁、你想拿回什么），而不是主题。（英文原文：[to-questionnaire](./to-questionnaire/SKILL.md)）
- **[wait-what-zh](./wait-what-zh/SKILL.md)** - 某条消息没讲明白的瞬间就发它。agent 会补上你缺的 context，用平实的语言重新表述，并使用你 `GLOSSARY.md` 里的词汇。（英文原文：[wait-what](./wait-what/SKILL.md)）

## Model-invoked

模型或用户都可以触达。

- **[grilling-zh](./grilling-zh/SKILL.md)** - 围绕计划、decision 或 idea 持续访谈用户，直到 design tree 的每个分支都被解决。它是 `grill-me`、`grill-with-docs`、`triage`、`wayfinder` 和 `improve-codebase-architecture` 背后的可复用访谈 primitive。（英文原文：[grilling](./grilling/SKILL.md)）
- **[writing-for-agents-zh](./writing-for-agents-zh/SKILL.md)** - 为 agents 编写文档：skills、AGENTS.md/CLAUDE.md，以及任何 agent 通过 pointer 到达的文档。（英文原文：[writing-for-agents](./writing-for-agents/SKILL.md)）
