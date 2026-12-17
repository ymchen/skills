## 它做什么

`wizard` 会生成一个交互式 bash 脚本，一步步带一个人走完一套手工流程：配置第三方服务、执行一次性迁移、把项目从状态 A 移到状态 B。它会打开每一个 URL，说明该点击什么、复制什么，捕获返回的内容，并把它写入 `.env` 文件和 GitHub Actions secrets。

[agent](https://www.aihero.dev/ai-coding-dictionary/agent) 负责写脚本，但从不会运行它。运行的人是你，在你自己的机器上。wizard 是一个程序，不是一份操作说明。脚本按顺序执行每一步，并保留你输入的值。你要做的是点击、粘贴和按回车。

## 何时使用

你可以输入 `/wizard`，agent 也可以自己主动使用它。当它遇到必须由你完成的步骤时（一个它无法签发的 key、一个它点不了的 dashboard），它会为你构建一个 wizard，而不是把说明写进聊天里让它们滚走。

当下一个卡住你的事情是要走一趟 dashboard 时，就可以用它：

| 情况 | wizard 会做什么 |
| --- | --- |
| 一位新开发者需要在应用启动前配置六项服务 | 按顺序打开每个 dashboard，捕获 key，并写入 `.env` 和 CI |
| 一次性的迁移需要按特定顺序拨动开关 | 把不可逆的步骤安排在确认关卡之后 |
| 一个项目需要从状态 A 移到状态 B 一次 | 引导你走完这次过渡，并报告它做不到的部分 |
| 你正要把这些步骤写进一份 README | 改为写一份可执行的版本，某一步过期时会显眼地失败 |

不要用它来*决定*要构建什么；那种事情要用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 和 [to-spec](https://aihero.dev/skills-to-spec)。

## 前置条件

生成它没有前置条件。它写出的 wizard 运行在 bash 上，当某个阶段要设置 GitHub secret 或 variable 时会用到 `gh`。如果 `gh` 缺失或未通过认证，运行不会失败。那个阶段会显示一条警告，收尾总结会告诉你哪些需要手动设置。

## 阶段

**阶段**是屏幕上的一项聚焦任务。脚本会在阶段之间清空终端，所以一个超出屏幕的阶段会丢掉滚走的那部分内容。你按依赖顺序编写阶段，并设置 `TOTAL_STAGES`，它决定进度显示。

这个 [skill](https://www.aihero.dev/ai-coding-dictionary/skill) 在写任何脚本之前先界定流程的范围。它会去读仓库，而不是空着手来问：`.env*`、`docker-compose*`、框架配置，以及 `.github/workflows/` 中每一处 `secrets.*` / `vars.*` 引用。其中每一处引用都是 wizard 必须产出的一个值。然后它会给你看按顺序排列的阶段列表，请你确认。只有你确认之后，它才会把每个阶段对应到一个人实际要走的精确路径（「Dashboard → Developers → API keys → Reveal test key → copy」）。在它不知道当前 UI 的地方，它会问你或查文档，而不是编造点击步骤。

对每个捕获到的值，界定范围决定它去哪里：

| 去向 | 何时 |
| --- | --- |
| 仅 `.env` | 本地开发需要，CI 不需要 |
| GitHub secret | CI 会读取，且内容敏感 |
| GitHub variable | CI 会读取，且内容是公开的 |
| `.env` 和 secret 都要 | 本地开发和 CI 都需要 |
| 哪里都不写 | 该阶段是纯操作：拨动一个开关、升级一个套餐 |

## 模板已经解决了 UX

这个 [template](https://github.com/ymchen/skills/blob/main/skills/engineering/wizard/template.sh) 自带整套体验：带剩余时间的进度、确认关卡、包括 WSL 在内的跨平台 URL 打开、敏感值的隐藏输入、幂等的 `.env` upsert、`gh secret` / `gh variable` 写入，以及一份列出所有不得不跳过之事的收尾总结。`STAGES` 标记以上的全部内容都是固定的库，每个 wizard 里都一模一样，从不手工修改。因为库本身从不变化，每个 wizard 的行为方式都相同。每个 wizard 唯一的工作，就是界定流程范围并编写它的各个阶段。

写 wizard 的 agent 从不从头到尾运行它，因为脚本会打开浏览器并等待人的输入。agent 改为做静态检查：`bash -n`、在可用时运行 `shellcheck`，并追踪确认每个值都落在界定范围所说的位置，且每个 `set_secret` 名称都与 CI 里一个真实的 `secrets.*` 引用匹配。所以第一次运行是你的，那次运行就是测试。

## 默认是临时的

| 你手上的东西 | 该怎么处理这个脚本 |
| --- | --- |
| 一次性迁移、个人设置、不会再重复的过渡 | 存到临时路径或 `scripts/` 路径，运行它，然后删掉 |
| 仓库里的下一个人也会用到的设置路径 | 提交它并在 README 里加上链接，让他们直接运行脚本，而不是再去问 agent |

## 常见问题

**我的 API key 会进入模型的上下文吗？**

不会。写脚本的是 agent，它不运行脚本。脚本由你自己运行，它用隐藏的终端输入捕获 key，并直接写到 `.env` 或 `gh secret`。wizard 是一个 CLI，模型并没有连到它上面。这一点只对 wizard 在运行时捕获的值成立。如果你在界定流程范围时把 key 粘贴进聊天，那它就会像其他粘贴过的文本一样进入 [context](https://www.aihero.dev/ai-coding-dictionary/context)。

**我能回头修改输错的值吗？**

运行中途不行。没有返回按钮。阶段只能向前走，在第 3 个阶段答错，就意味着要 Ctrl-C 然后重新运行。重新运行成本很低，因为任何已经写入 `.env` 的值都会作为默认值再次提供，所以你可以在答对的阶段一路按 Enter，只重打错的那个。用户在发布周就提出了这个请求，到现在仍然没做：「很喜欢！不过有一件事，有没有办法回去修改已经输入的内容？」

**它知道我设置过什么吗？**

部分是，而且比发布时的反响所设想的要少。它提问前会读仓库（你的 `.env` 文件、`docker-compose`、框架配置、CI 里的 `secrets.*` 引用），所以它只圈定缺失的值，而不是像 README 那样从零开始。它做不到的是去检查第三方服务。如果一个 key 已经在你的 `.env` 里，wizard 会把它提供回来，按 Enter 就保留它；如果你早已创建了 Stripe 账号却从未保存 key，wizard 仍然会把你送去 dashboard。

**它在工作流中处于什么位置，是在 grilling 和 spec 之后吗？**

没有特定位置。它是一个独立工具，不是流程链中的一步。人们通常猜的顺序是 `/grill-with-docs → /to-spec → /wizard`，这个顺序也没问题，但真正的触发条件是出现一套手工流程，而这在任一时点都可能发生：开始之前、构建中途，或上线很久以后。它也可以当作发现工具。在你投入这项工作之前，界定范围会找出任务隐藏的前置条件，比如你从没想过的三个 API key。

**它在 Claude Code 之外能用吗？**

脚本可以。它是纯 bash，无论由哪个 [harness](https://www.aihero.dev/ai-coding-dictionary/harness) 生成，运行起来都一样。skill 本身是 model-invoked 的，所以到处都会列出来：在 Claude Code 里输入 `/wizard`，在 Codex 里输入 `$wizard`，或者直接描述你卡住的那个设置。因为是 model-invoked，它也避开了 [#693](https://github.com/mattpocock/skills/issues/693)：在那里，Claude 的桌面端和网页应用会把 *user-invoked* 的 skill 从 [model](https://www.aihero.dev/ai-coding-dictionary/model) 的列表里丢掉，并报告为未安装。

**它以前不是 user-invoked 的吗？**

以前是。它现在是 model-invoked 的，所以当 agent 碰到必须由你完成的步骤时，它会不经提示地使用它。你以前能做的事情没有一样失效。model invocation 让 agent 也能调用 skill，所以 `/wizard` 的表现和以前一样。这个改动修好了一个失败场景。以前，一个在构建中途撞上凭据墙的 agent 会往聊天里丢六个带编号的步骤让你手工照做。现在它会写一个 wizard。

**它以前放在 `in-progress/` 里。现在在哪里？**

从 v1.2 起在 `engineering/`。它从 beta 桶里毕业，现在随插件发布，所以它会随其他晋升的 skill 一起到来，不需要单独安装。毕业时它的行为没有变化。

## 它正常工作的标志

- 在任何脚本存在之前，你会先看到一份按顺序排列的阶段列表、每个阶段产出的值，并被要求确认。
- 每个 URL 都会在请求那一页的值之前先打开。绝不会要你粘贴还没被引导去获取的东西。
- 敏感值在盲打状态下输入。没有任何敏感内容会回显到你的滚动记录里。
- 每个阶段都能装进一屏。你还需要的内容不会滚走。
- 按 Ctrl-C 后重新运行会从你停下的地方接着走，并把已经保存的值作为默认值提供出来。
- 最后一屏会列出它写了什么，并单独列出它做不到、必须你手工完成的事项。

## 它在整体中的位置

`wizard` 是一个随时可以拿起来用的独立工具，位于自动化停下、必须由人来点击的那条线上。它最接近的邻居是 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills)，因为两者都是为了把仓库带入可用状态。那一个配置的是这套 skill 集合，`wizard` 则为其他所有东西生成设置路径。它也和 [implement](https://aihero.dev/skills-implement) 搭配：当一次构建落地了需要凭据或手工切换的功能时，wizard 覆盖那些只有人能做的步骤。当你不确定此刻哪个 skill 合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为你指路。
