## 它做什么

`diagnosing-bugs` 对棘手的 bug 或性能回退跑一场六阶段的诊断：构建复现、最小化复现、给假设排序、插桩、带回归测试修复、清理。

在**紧密**的反馈回路出现之前，它不会让 agent 形成理论：一条有名字的命令，已经跑过一次，在*这个* bug 上变红、修好之后变绿。拿到一份 bug 报告，编码 agent 默认会读代码、猜原因。这个 skill 会拦住这种事。如果不存在能变红的命令，就没有阶段 2。这道关卡就是这个 skill 的全部意义。回路一旦存在，之后的一切（二分、假设检验、插桩）都是机械劳动。

## 何时使用

输入 `/diagnosing-bugs`，或者当任务合适时，agent 会自己用它。它是 model-invoked 的，会在你说“diagnose”或“debug this”，或有人报告某样东西坏了、抛异常、失败或变慢时触发。

在硬骨头上用它：第一眼看不出解法的问题、间歇性的 flake、两个已知良好状态之间引入的回退。它故意做得慢而彻底，所以对于你希望一条消息就得到答案的问题，它是错误的工具。

| 你的情况 | 去哪里 |
| --- | --- |
| 一个你能描述成症状的具体缺陷 | 用这个 skill |
| 一个慢接口，或一个有已知前后对比的耗时回退 | 用这个 skill。它有一条性能分支（先测基线，再二分） |
| “这个代码库的瓶颈在哪里？”，没有具体症状 | 不是这个 skill。它诊断一个已知失败，不做审计 |
| 别人发来的原始 bug 报告，还没确认或整理成文 | 先用 [triage](https://aihero.dev/skills-triage) |
| 用来回答设计问题而非追查缺陷的一次性代码 | [prototype](https://aihero.dev/skills-prototype) |
| 按计划测试先行地构建行为 | [tdd](https://aihero.dev/skills-tdd) |
| 修好之后，追问怎样才能预防这个 bug | [retro](https://aihero.dev/skills-retro)，在同一个会话里运行 |
| 找不到合适的 seam 来锁定这个 bug | [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture)，由你自己发起 |

## 紧密的反馈回路就是这个 skill

阶段 1 最费力气，因为它是唯一困难的阶段。skill 列出了构建回路的方法，大致按偏好顺序排列：

1. 在能触达 bug 的任意 seam 上写一个失败测试。
2. 对运行中的 dev server 用 curl 或 HTTP 脚本。
3. 用 fixture 输入做一次 CLI 调用，再和已知良好的快照做 diff。
4. 无头浏览器脚本，对 DOM、console 或 network 做断言。
5. 回放一份捕获：保存下来的请求、payload 或事件日志，隔离地跑过这条代码路径。
6. 一次性 harness：系统的最小集合，一次函数调用。
7. property 或 fuzz 循环，用于“有时输出错误”。
8. 可以交给 `git bisect run` 的二分 harness。
9. 差分循环：同一输入，旧版本对新版本。
10. 一个 [human-in-the-loop](https://www.aihero.dev/ai-coding-dictionary/human-in-the-loop) 的 bash 脚本，最后的办法。skill 为此附带 `scripts/hitl-loop.template.sh`：agent 跑脚本，你在终端里跟着提示操作，你的回答以可解析的输出回来。

*有*一个回路不是目标。**紧密**才是：快（秒级）、确定（每次运行结论相同）、锐利（断言你的确切症状，而不是“没崩溃”）、并且 agent 没有你也能跑。一个 30 秒的 flaky 回路比没有好不了多少。对于偶尔才出现的 bug，目标不是干净的复现，而是**更高的复现率**：循环触发器、并行、加压、注入 sleep，直到 flake 率足够高，可以拿来调试。

如果 agent 建不出回路，skill 会叫它停下来并说明，列出试过什么，然后向你要 [environment](https://www.aihero.dev/ai-coding-dictionary/environment) 的访问权限、一份捕获的 artifact，或者添加临时插桩的许可。它不能再去形成假设。

## 阶段之间的关卡

这些阶段是关卡，不是清单。某个具体条件成立之前，agent 不能进入该阶段。

| 关卡 | 必须成立的条件 |
| --- | --- |
| 进入阶段 2 | 一条有名字的命令，已经跑过并贴出了它的输出，能在这个 bug 上变红 |
| 进入阶段 3 | 复现已复现*并且*已最小化：剩下的每个元素都是复现这个 bug 所必需的 |
| 进入阶段 4 | 存在 3 到 5 个已排序、可证伪的假设，每个都说出自己的预测，并在任何假设被测试之前展示给你 |
| 进入阶段 5 | 探针映射到一个具体的预测，一次只动一个变量，每条 debug 日志都带一个像 `[DEBUG-a4f2]` 的标签，这样一条 grep 就能找到全部以便清理 |
| 完成 | 原来的复现不再复现，插桩已移除，commit 消息写明最后被证实正确的假设 |

阶段 5 有一个例外。agent 在修复之前写回归测试，但仅当存在一个**正确的 seam**：在那里，测试能练到调用点实际出现的真实 bug 模式。如果唯一可用的 seam 太浅，skill 会让 agent 明说，而不是写一个给人虚假信心的测试。缺少 seam 本身就是一项发现，agent 要把它记录下来，而不是藏起来。

## 常见问题

**它会在我想直接要个答案的快速提问上触发。**
这是这个 skill 被报告最多的问题。特别是在 GPT-5.6-Sol 上，有用户报告它会被一段普通的问题描述触发：“模型反而触发了相当正式的 diagnosing-bugs skill。然后它会先构造一个复现场景（常常是价值有限的模拟场景），之后才给我回答或建议。这导致回复延迟明显。”有四个人分别在 [issue #578](https://github.com/mattpocock/skills/issues/578) 报告了同一个问题。已接受的修法是先从轻量的方式入手，只在问题需要时才升级到完整诊断，但这个改动还没发布。这个 skill 是按 Claude Code 的调用行为调校的，激活阈值更低的[模型](https://www.aihero.dev/ai-coding-dictionary/model) 会过于频繁地触发它。在修复发布之前，变通办法是直接说你要什么（“只回答这个，不要诊断”），或者在[harness](https://www.aihero.dev/ai-coding-dictionary/harness) 里为它关掉 model invocation。

**能把它指向一个代码库，问性能问题在哪里吗？**
不能。它诊断一个你已经能说出名字的失败。它的性能分支针对的是有症状的回退（先建立一个基线测量，再二分，先测量后修复），不是主动巡查。做主动版本的 skill 曾被[提出并关闭](https://github.com/mattpocock/skills/issues/431)；目前没有 skill 做这件事。

**它在写修复之前会停下来问我吗？**
不会。只有阶段 3 有一个人工检查点：排好序的假设清单会在任何测试之前展示给你，如果你不在，agent 会按自己的排序继续。插桩与修复之间没有关卡，所以 agent 可以在你认同它的根因之前就开始写代码。[Issue #124](https://github.com/mattpocock/skills/issues/124) 要求加上那道关卡，目前仍是开放状态。如果你想要，就在调用 skill 时说明。

**我已经对这个 bug 报告跑过 `/triage` 了。这还是同样的工作吗？**
有一部分是，而且两个 skill 都没提。正如一位读者说的：“triage 的第 3 步本质上就是 diagnosing-bugs 阶段 1 到 2 的一个浅层、有边界的实例，但两个文件都没提另一方。” triage 做的是一轮有边界的检查：这真的是 bug 吗，表面在哪里；这个 skill 则做彻底版本。先跑 triage 不浪费，因为它的核实常常给你阶段 1 的大部分原材料。但要有心理准备：这个 skill 会完整重做这些工作，而且没有任何交叉引用会告诉你这一点。

**它粘贴的复现输出会泄露敏感信息吗？**
有可能。skill 会让 agent 粘贴调用命令及其输出，并索取 HAR 文件、日志转储和 core dump 这样的 artifact。没有任何指示让 agent 对它们做脱敏。[Issue #674](https://github.com/mattpocock/skills/issues/674) 正好提出了这一点（凭据、token、cookie 和个人数据被复制进聊天、issue 或 PR），并提议加一道脱敏护栏。该 issue 仍开放、未实现。眼下请把脱敏当作你自己的事，尤其是在输出要去任何公开地方之前。

**我的安全扫描器把这个 skill 标为高风险。**
Snyk 会标记它，而这是误报。它是这一套里唯一一个附带可执行 shell 脚本（`hitl-loop.template.sh`）、并附有运行它和 curl 一个 dev server 的说明的 skill。附带的 `.sh` 文件、运行它的说明和对外 HTTP 请求，加在一起就足以触发静态扫描器。这个脚本本身大约是 30 行的 `read -r -p` 提示，等人类输入。扫描器评估的是 skill 可能做什么，不是已证实的漏洞利用。

**`/diagnose` 怎么了？**
v1.0.0 把它改名为 `/diagnosing-bugs`。旧名字已经不存在了。你那边任何串联 `/diagnose` 的东西（包装 skill、保存的 prompt）都需要更新。

## 它正常工作的标志

- 在提出哪怕一个理论之前，它先给你看一条命令和它的红色输出。如果理论先到，这个 skill 就没在运行。
- 它复现的失败是你报告的那个，不是它顺路找到的邻近失败。
- 它在开始猜之前先把复现缩小，并且能告诉你为什么剩下的每一块都还需要。
- 在测试任何一个之前，它先给你看一份排好序的 3 到 5 个假设的清单，每个都带有你可证伪的预测。
- 它加的每条 debug 日志都带一个像 `[DEBUG-a4f2]` 的标签，在它宣布完成时，grep 这个标签的结果应为空。
- commit 或 PR 消息写明哪个假设是对的。
- 当它不能用测试锁定 bug 时，它会直接说，而不会写一个浅层的测试。

## 它在整体中的位置

`diagnosing-bugs` 是一个随时可用的独立 skill。出问题时你启动它，修复和回归测试到位时它结束。它不保存状态，也不需要事先设置。[ask-matt](https://aihero.dev/skills-ask-matt) 会把“有什么东西坏了”的问题引到这里。

两个邻居很重要。[retro](https://aihero.dev/skills-retro) 在它之后：修好之后，在同一个会话里跑它，问一问本来怎样能预防这个 bug，此时会话掌握的信息比开始时更多。`diagnosing-bugs` 自己从不调用 `retro`，因为 `retro` 是 user-invoked 的。[triage](https://aihero.dev/skills-triage) 在它之前，面向别人发来的原始报告的 bug，把同样的前两个阶段做得浅一些。
