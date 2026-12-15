# 贡献指南 / Contributing

[简体中文](#简体中文) · [English](#english)

---

## 简体中文

欢迎为页面重定向靶场贡献新用例、修复现有用例或改进文档。

### 新增一个用例

1. 在 `test_case/` 下新建一个 HTML 页面，文件名用小写 kebab-case，例如 `my-new-case.html`。
2. 页面最终跳转到统一的落地页，并带上用例标识：

   ```js
   location.href = 'redirected.html?case=my-new-case';
   ```

3. 在页面的 `<script>` 中写一小段注释，说明：
   - 该用例使用的重定向手法
   - 逆向时应该如何定位跳转代码
4. 在 `index.html` 的 `.test-list` 中新增一张卡片，包含 `data-category`（分类标识）、分类标签、标题、说明和链接。
5. 在 `README.md` 与 `README.zh-CN.md` 对应的分类表格中各加一行，两个文件都要更新。
6. 本地验证（见下），确认跳转确实发生、没有 JS 报错。

### 现有分类标识

| `data-category` | 显示名称 |
| --- | --- |
| `detect` | 环境检测 |
| `form` | 表单提交 |
| `timing` | 时序控制 |
| `runtime` | 时机/异步 |
| `frame` | 框架/上下文 |
| `obfuscation` | 代码混淆 |
| `interaction` | 用户交互 |
| `dom` | DOM/静态 |
| `decoy` | 误报测试 |

如需新增分类，请同时更新 `index.html` 中的筛选按钮和 `styles.css`（如需要）。

### 本地验证

```bash
# 任意静态服务器即可
python -m http.server 8080
# 然后浏览器访问 http://localhost:8080
```

请确认：
- 新用例能跳转到 `redirected.html?case=<你的用例标识>`
- 落地页显示的“来源用例”与预期一致
- 页面控制台没有报错
- 首页筛选分类后，新用例出现在正确分类下

### 提交 PR

- 一个 PR 尽量只做一件事（新增用例 / 修复 / 文档）。
- 提交前请自己跑一遍上面的验证步骤。
- 在 PR 描述里说明用例的手法与考察点。

---

## English

Contributions are welcome — new cases, fixes to existing cases, or documentation improvements.

### Adding a case

1. Create an HTML page under `test_case/`, named in lowercase kebab-case, e.g. `my-new-case.html`.
2. Make the page land on the shared success page with a case identifier:

   ```js
   location.href = 'redirected.html?case=my-new-case';
   ```

3. Add a short comment in the page's `<script>` explaining:
   - the redirect technique used
   - how a reverse-engineer should locate the navigation code
4. Add a card to `.test-list` in `index.html` with a `data-category`, category tag, title, description and link.
5. Add one row to the matching category table in **both** `README.md` and `README.zh-CN.md`.
6. Verify locally (see below) that the redirect fires and there are no JS errors.

### Existing category ids

| `data-category` | Label |
| --- | --- |
| `detect` | Environment detection |
| `form` | Form submission |
| `timing` | Timing / sequence |
| `runtime` | Async / scheduling |
| `frame` | Frames / context |
| `obfuscation` | Code obfuscation |
| `interaction` | User interaction |
| `dom` | DOM / static |
| `decoy` | False-positive test |

If you add a new category, update the filter buttons in `index.html` and `styles.css` as needed.

### Local verification

```bash
# any static server works
python -m http.server 8080
# then open http://localhost:8080
```

Confirm:
- the new case lands on `redirected.html?case=<your-case-id>`
- the success page shows the expected source case
- the console is clean
- the card appears under the right category after filtering

### Pull requests

- Keep one PR focused on one thing (new case / fix / docs).
- Run the verification steps above before opening the PR.
- In the PR description, explain the technique and what the case tests.
