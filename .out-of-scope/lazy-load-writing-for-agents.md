# 在判断 agent 面向写作的 skill 里懒加载 `writing-for-agents`

`retro` 每次运行都会加载 `writing-for-agents`，不只在它要写东西之前。要求把这次加载推迟到 skill 真正去改 skill、`AGENTS.md`/`CLAUDE.md` 或文档时，超出范围。

## 为什么超出范围

`writing-for-agents` 不只是一份风格指南。它定义了什么是空转指令（no-op instruction）、什么构成一个好 skill，而 `retro` 在写任何东西之前，就用这些定义去判断它读到的引导文件。一次只读只报的 retro 同样需要它。懒加载的话，No-ops 与 Skills candidates 就是在一把没有刻度的尺子下被判断的。

## 以往请求

- #1238：「retro：只在写之前加载 writing-for-agents」（已关闭）