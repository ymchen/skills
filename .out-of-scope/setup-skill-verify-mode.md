# `setup-matt-pocock-skills` 的校验/检查模式

本项目不会为 `setup-matt-pocock-skills` 增加专门的校验/检查模式（或单独的校验 skill）。

## 为什么超出范围

用第二个 skill（或一个 `--verify` 参数）去检查 `docs/agents/*.md` 产物是否仍符合种子模板的 schema，会与现有 setup skill 在对话中已经处理的工作重复。

预期的工作流是：**运行 `/setup-matt-pocock-skills`，告诉它去校验你当前的配置。** 这个 skill 是 prompt 驱动的，所以维护者可以把它的范围收在一次校验上（「什么都别改，只把我现有的文件对着当前种子模板检查一遍并报告偏差」），不需要另开一条代码路径。加参数或加一个兄弟 skill，会把一个本来就能通过自然语言入口表达的功能拆散。

把配置管理收敛在单个 skill 上，也避免了种子模板演进时两个 skill 彼此漂移的维护成本。

## 以往请求

- #106：功能请求：为 setup-matt-pocock-skills 增加校验/检查模式