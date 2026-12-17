## 它做什么

`pr` 定义 pull request 正文的形状：展示改动的 **Summary**、证明它确实有效的 **Evidence**，以及一个关于落地风险有多大的 **Merge Danger** 判断。它是一份格式参考，不是工作流。它不 push 分支、不创建 PR，也不决定 PR 里放什么。它告诉 [agent](https://www.aihero.dev/ai-coding-dictionary/agent)，写正文时正文应该长什么样。

Summary 是视觉化的，不是一段话。默认的 PR 正文用散文描述 diff。这一份会选出能把关键点说清楚的**最小视图**（伪代码、调用树、组件树、文件树、Mermaid 图，或 shaped diff），并让它周围的文字保持简短。评审者已经打开了 diff，所以正文要让他们在读之前先看到它的形状。

## 何时使用

输入 `/pr`，或者 agent 在写 PR 正文时会自动使用它。

| 你的情况 | 该用 |
| --- | --- |
| 分支已就绪，需要一份评审者能快速扫读的正文 | `pr` |
| 代码写好了，但还没有人评审过 | 先用 [code-review](https://aihero.dev/skills-code-review)，再用 `pr` |
| PR 已打开，评审意见正陆续回来 | 这一组里还没有；`pr` 只写正文 |

## 模板

三个部分，按这个顺序：

- **Summary**：一个或多个小图，每个放在它所支撑的简短文字旁边。用一个，有时用几个，很少全部都用。只保留评审者需要的调用、文件、props 和边界。
- **Evidence**：before 和 after。当改动是视觉性的，而且 [environment](https://www.aihero.dev/ai-coding-dictionary/environment) 能截图时，截图是最强的证据。否则，就用那个之前失败、现在通过的确切测试（写成伪代码），或者变化了的控制台输出。
- **Merge Danger**：改动是一扇**单向门**还是一扇**双向门**，以及它的**爆炸半径**。双向门逆转成本低；单向门（破坏性迁移、公共 API 移除、难以逆转的决策）则不是。爆炸半径会点明如果改动出错，哪些东西可能坏：布局偏移、API 的消费者、移动端响应性。

对门的判断是核心观点。它把 “这次合并安全吗？” 从一种直觉，变成评审者可以提出异议的明确论断。它还告诉评审者该把 [human review](https://www.aihero.dev/ai-coding-dictionary/human-review) 花在哪里。爆炸半径小的双向门快速扫过，单向门则慢慢读。

## 常见问题

**我可以相信 agent 自己做的门的判断吗？**

不能盲信，而把它写出来正是为了这一点。写了这个改动的 agent，就是给它打分的那一个，所以当它说 “双向门，爆炸半径小” 时，你要最警惕。diff 也常常掩盖一个改动是否可逆。正如一位用户所说：“回滚一个 commit 并不能撤回已经发出的一批邮件”；一个加了 flag 的上线，也只在新格式的第一次写入落地之前才算双向门。这个 skill 给 agent 的是一条定义（破坏性操作和难以逆转的决策属于单向门），而不是清单，所以请最仔细地看 Merge Danger 那一行。有两件事有帮助：确保 agent 眼前有[任务（ticket）](https://www.aihero.dev/ai-coding-dictionary/ticket)或 [spec](https://www.aihero.dev/ai-coding-dictionary/spec)，而不只是 diff；并把你的 repo 一向当作单向门的改动（schema 迁移、任何向外发布或删除的东西）写在 agent 做判断之前会读到的地方。

**它会替我创建 PR 吗？**

不会。`pr` 只负责正文。[implement](https://aihero.dev/skills-implement) 最后会 commit 到当前分支。想要一个能打开 PR 的 skill 或选项（比如一个 `/to-pr`，或者让 `implement` 打开 PR 而不是 commit）的请求，目前仍是开放的提议。一位用户的变通方法是在本地给 `implement` 加一句覆盖指令，让它打开 PR。[implement-spec](https://aihero.dev/skills-implement-spec) 是例外：当你的 issue tracker 通过 PR 关闭工作，或者你主动要求时，它会打开一个 draft PR。因为 `pr` 是 model-invoked 的，所以你让它打开 PR 时，agent 会用这种形状写正文。

**它会不会只是又造出一大堆文字和图表？**

这个 skill 的设计就是为了防止这种情况，但它仍然可能发生。用户对 agent 写的 PR 正文的抱怨如出一辙：“摘要很长，可我只想知道改了什么、怎么验证的、什么可能坏、合起来安不安全。”这个 skill 会告诉 agent 跳过开场白、文字保持简短，并选择最小视图，通常只用一个图，很少全部都用。如果你还是拿到一摞图表，那就是 agent 无视了这些要求。如果正文大是因为 diff 大，那问题出在 PR 的大小上，`pr` 不会替你拆分。

**我的 repo 已经有 PR 模板了。以哪一个为准？**

默认情况下，哪个都不算。`pr` 有自己的模板，不会去找 `.github/pull_request_template.md` 或类似的文件。有几位用户请求让这个 skill 使用 repo 的模板。如果你什么都不做，agent 对同一份文档会有两套互相冲突的指令。在你 repo 的 agent 文档里把它定下来，例如填写 repo 的模板，然后把 Summary、Evidence 和 Merge Danger 放在它下面。

**输出是 HTML 吗？为什么 Mermaid 图渲染不出来？**

输出是一份 markdown 的 PR 正文，不是 HTML 页面。GitHub 和 GitLab 会在 PR 描述里渲染 Mermaid 代码块，但终端不会，所以当 agent 在本地展示给你时，图看起来就是原始文本。用 CLI harness 的用户用 ASCII Mermaid 渲染器，或者让 agent 把 HTML 版本附到 PR 上，以此绕过这个问题。Mermaid 是六种视图之一。调用树、文件树或 shaped diff，在哪里读起来都一样。

**它能整理回来的评审评论吗？**

不能。它写完正文就停下。用户不止一次想要一种办法来 triage 来自其他开发者或 review bot 的评论（哪些值得处理，哪些不成问题）。这个 skill 不做这件事。

**PR 变化时，它会保持正文最新吗？**

不会。它只在某个时间点写一次正文，PR 在评审中发生变化后，这份正文就过时了。大改动之后，请让 agent 重写正文。agent 又是在写 PR 正文，所以它还会用同样的形状。

**我的改动没有 UI。Evidence 里写什么？**

除了截图以外的所有东西。只有改动是视觉性的时候，截图才是最强的证据。对于迁移、后台任务或重构，证据是那个之前失败、现在通过的确切测试，或者变化了的控制台输出。单说 “测试都绿了” 只是一个说法，不是 before 和 after。

**它能把正文标注成由 LLM 写的吗？**

单靠它自己不行。一位用户的做法是在 repo 的 agent 文档里写一条长期指令，要求 agent 写的每个 issue、评论和 PR 都以一行披露结尾。那条规则属于 repo，能覆盖 agent 发布的所有东西，而不该写在只针对一种文档的模板里。

## 它正常工作的标志

- 不用打开 diff，光看 Summary 的图就能知道这个 PR 改了什么。
- 正文没有开场白：直接以 Summary 标题开头。
- Evidence 部分展示了 before 和 after，而不是一句测试通过的说法。
- 每个 PR 都写明门的类型和爆炸半径，而你会慢下来读的就是那些单向门。

## 它在整体中的位置

当构建以 pull request 的形式交付时，`pr` 位于 review 和 retro 之间：`to-spec → to-tickets → implement → code-review → pr → retro`。它是 model-invoked 的，所以 agent 在那条链之外写 PR 正文时，它也会自行触发。

- [code-review](https://aihero.dev/skills-code-review) 在它之前运行，因为 PR 正文应该描述一个已经评审过的 diff。
- [implement](https://aihero.dev/skills-implement) 生成正文所描述的 commit。

当你不确定这种情况该用哪个 skill 时，[ask-matt](https://aihero.dev/skills-ask-matt) 会在整个集合里为你指路。
