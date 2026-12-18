# 提交规范

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)，由 [Cocogitto](https://docs.cocogitto.io/)（`cog`）通过 `commit-msg` git hook 校验。

## 格式

```
type(scope): subject

body
```

`scope` 可省略。`body` 对非简单改动必填，用来解释「为什么」，而不是复述 diff。

## type

只允许这 11 种：

| type | 用途 |
| --- | --- |
| `feat` | 新增 skill、新增文档页面、新增能力 |
| `fix` | 修正错误行为、错译、失效链接 |
| `docs` | 只改文档，不改行为 |
| `chore` | 杂务：依赖升级、版本同步、脚本维护 |
| `refactor` | 不改行为的重构 |
| `test` | 测试相关 |
| `ci` | CI 配置与 workflow |
| `build` | 构建配置 |
| `perf` | 性能改进 |
| `style` | 格式调整，不改语义 |
| `revert` | 回滚此前的提交 |

## scope

`scope` 用 skill 名，不用别的分类名。这是本仓库的主要约定：

```
feat(wayfinder): add a router for the planning skills
docs(tdd): rewrite the red-green-refactor walkthrough
fix(triage): stop the label check from matching substrings
```

历史上本仓库把 skill 名直接当前缀（`wayfinder: ...`、`refine: ...`、`grilling: ...`），`cog` 会拒绝这种写法，因为它不是合法的 type。改用 scope 表达同一件事，语义不变。

跨多个 skill 或不属于任何 skill 的改动省略 scope：

```
chore: bump the changesets CLI
docs: add the commit conventions page
```

## subject

三条规则，`cog` 只校验第一条，后两条靠自觉：

1. **有 type 和冒号。** 缺了直接提交失败，这是 hook 唯一强制的部分。
2. **小写开头。** 写 `add a router`，不写 `Add a router`。
3. **不以句号结尾。**

祈使语气，描述这个提交做完之后的状态：`add`、`fix`、`remove`，不是 `added`、`fixes`、`removing`。长度控制在 72 字符内。

## 版本号仍由 changesets 管

`cog` 在本仓库只做校验，不做发版。版本号、`CHANGELOG.md` 和 git tag 由 [changesets](https://github.com/changesets/changesets) 管理（`.changeset/config.json` 与 `.github/workflows/release.yml`）。

`cog.toml` 里因此关掉了这些能力：

- `disable_changelog = true`：不生成 CHANGELOG。
- `disable_bump_commit = true`：不产生 bump 提交。

**不要运行 `cog bump`。** 它与 changesets 是两套版本机制，同时用会互相覆盖版本号和 tag。

## 配置要点

`cog.toml` 里有两项不显眼但必须存在的设置：

- `tag_prefix = "v"`：本仓库的 tag 形如 `v1.4.1`。不写这行，`cog` 认不出任何 tag，`cog check -l` 会直接报 `unable to get any tag`。
- `from_latest_tag = true`：让不带参数的 `cog check` 只检查最近一个 tag 之后的提交，而不是从第一个提交开始翻全部历史。

`ignore_merge_commits` 与 `ignore_fixup_commits` 也都打开了。合并提交和 fixup 提交的信息由 git 生成，不该按本规范要求。

## 安装 hook

hook 只有装了才生效，每个 clone 需要执行一次：

```sh
cog install-hook --all
```

已经存在 `.git/hooks/commit-msg` 时加 `--overwrite`，否则 `cog` 会停下来问要不要覆盖。

真正的校验逻辑在 [`.githooks/commit-msg`](../../.githooks/commit-msg)，随仓库版本化；`.git/hooks/` 不进版本库，所以 `cog` 装进去的只是一个转调它的 shim。`.githooks/**` 由 `.gitattributes` 固定为 LF 换行（本仓库开着 `core.autocrlf`）。

没装 `cog` 时 hook 会打印一行提示并放行，不阻塞提交。

## 手动检查

```sh
cog check                    # 最近 tag 之后的提交
cog check <range>            # 指定范围，例如 origin/main..HEAD
cog verify "feat: ..."       # 单条信息
cog verify --file .git/COMMIT_EDITMSG
```

`cog check` 会翻出历史里不合规的提交。本仓库从上游 `mattpocock/skills` 继承了 `Updates`、`Initial commit` 这类早期提交，它们无法修正，所以检查新提交时用 `from_latest_tag = true` 的范围，或显式传 range。

截至 v1.4.1，显式传 range 的结果：`HEAD~200..HEAD` 报 197 条不合规，从第一个提交起报 331 条。原因是 136 条没有 type 分隔符（上游把 skill 名或 PR 标题直接当 subject），61 条用了 `wayfinder`、`zh` 这类自定义前缀。不要为此改写历史。

## 为什么 hook 里带 `-i --ignore-fixup-commits`

`git commit --amend`、`git rebase -i` 的 squash 和 fixup、以及合并提交，都会经过 `commit-msg` hook。这些信息不是人写的，交给 `cog` 会误报。所以 hook 用：

```sh
cog verify -i --ignore-fixup-commits --file "$1"
```
