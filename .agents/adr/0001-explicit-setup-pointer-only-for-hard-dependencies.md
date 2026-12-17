# 显式的 `/setup-matt-pocock-skills` 指针只给硬依赖

工程类 skills 依赖 `/setup-matt-pocock-skills` 播下的按仓库配置（issue tracker、triage 标签词汇、领域文档布局）。有些 skill 离开这份配置就无法有意义地工作：它们必须发布到某个具体的 issue tracker，或必须应用某个具体的标签字符串。另一些只靠它来让输出更锋利（词汇、ADR 感知），没有它也能体面降级。

我们把它们分成**硬依赖**与**软依赖**：

- **硬依赖**（`to-tickets`、`to-spec`、`triage`）：包含一句显式的话：*「…本应已经提供给你；如果没有，运行 `/setup-matt-pocock-skills`。」* 没有那份映射，输出是错的，不只是模糊。
- **软依赖**（`diagnose`、`tdd`、`improve-codebase-architecture`）：只用模糊的措辞提到「项目的领域术语表」和「你正在改动的那片区域的 ADR」。文档不在，skill 照样工作，只是输出没那么锋利。

这种划分让软依赖 skill 保持 token 轻量，也避免把 setup 指针盲从地塞进它并不承重的地方。

> 本仓库是简体中文译本：文中 `/setup-matt-pocock-skills` 对应译本的 `/setup-matt-pocock-skills-zh`。