# 页面重定向靶场 (Page Redirect Goat)

这是一个用于Web逆向练习的页面重定向靶场，帮助开发者和安全研究人员学习和练习如何识别、分析和处理各种页面重定向技术。

## 项目介绍

页面重定向是Web应用中常见的技术，有时也被用于保护网站资源或混淆代码。本项目提供了多种重定向技术的实现示例，帮助学习者理解它们的工作原理以及如何进行逆向分析。

目前包含 45 个测试用例，按触发方式分为环境检测、表单提交、时序控制、时机/异步、框架/上下文、代码混淆、用户交互、DOM/静态、误报测试九类：

| 用例 | 分类 | 说明 |
| --- | --- | --- |
| [DevTool自动重定向](test_case/by-location.html) | 环境检测 | 打开开发者工具时自动重定向 |
| [环境条件判断重定向](test_case/conditional-redirect.html) | 环境检测 | 仅当浏览器语言为中文时才跳转 |
| [表单提交重定向](test_case/submit-form.html) | 表单提交 | 表单 onsubmit 中写入签名后提交 |
| [JS表单提交重定向](test_case/submit-form-by-js.html) | 表单提交 | JS 直接调用原生 `form.submit()` |
| [动态创建表单提交](test_case/dynamic-form.html) | 表单提交 | 表单由 JS 运行时创建并立即提交 |
| [Meta刷新重定向](test_case/meta-refresh.html) | DOM/静态 | 不使用 JS，由 meta refresh 定时跳转 |
| [document.write注入Meta刷新](test_case/document-write-meta.html) | DOM/静态 | 运行时写入 meta 标签，静态源码不可见 |
| [顶层窗口重定向](test_case/top-location.html) | DOM/静态 | 通过 `top.location` 跳出 iframe |
| [window.open自我跳转](test_case/window-open.html) | DOM/静态 | 使用 `window.open(url, '_self')` 跳转 |
| [location.replace延迟重定向](test_case/location-replace.html) | 时序控制 | 延迟执行 `location.replace`，不保留历史 |
| [多次链式重定向](test_case/chain-redirect.html) | 时序控制 | 经中间页两次跳转才到达最终目标 |
| [hashchange间接触发重定向](test_case/hashchange-redirect.html) | 时序控制 | 改 hash 与真正跳转的代码分离 |
| [字符编码拼接URL](test_case/charcode-location.html) | 代码混淆 | `String.fromCharCode` 还原目标地址 |
| [Base64 + eval混淆重定向](test_case/eval-base64.html) | 代码混淆 | 跳转语句 Base64 编码后 eval 执行 |
| [new Function构造执行](test_case/new-function.html) | 代码混淆 | 通过 `new Function` 构造并执行跳转代码 |
| [字符串形式setTimeout](test_case/string-timeout.html) | 代码混淆 | 跳转语句作为字符串传给 setTimeout |
| [字符串分段拼接URL](test_case/string-concat.html) | 代码混淆 | URL 拆成数组片段后拼接 |
| [方括号动态属性访问](test_case/bracket-notation.html) | 代码混淆 | 拆散 `location`/`href` 关键字规避搜索 |
| [外部JS文件中的重定向](test_case/external-js.html) | 代码混淆 | 跳转逻辑位于独立 JS 文件 |
| [隐藏链接程序化点击](test_case/anchor-click.html) | 用户交互 | JS 点击隐藏的 a 标签完成跳转 |
| [鼠标移动触发重定向](test_case/mousemove-event.html) | 用户交互 | 首次 mousemove 时才触发跳转 |
| [失焦事件触发重定向](test_case/blur-event.html) | 用户交互 | 窗口失去焦点时才触发跳转 |
| [headless环境检测重定向](test_case/headless-detect.html) | 环境检测 | 检测到自动化特征时才跳转 |
| [Referer条件重定向](test_case/referrer-gate.html) | 环境检测 | 仅当请求带 Referer 时跳转 |
| [访问计数触发重定向](test_case/visit-counter.html) | 环境检测 | 会话内第二次访问才跳转 |
| [postMessage间接触发重定向](test_case/postmessage-redirect.html) | 时机/异步 | 由 message 事件回调触发跳转 |
| [MutationObserver触发重定向](test_case/mutation-observer.html) | 时机/异步 | 由 DOM 变更间接引发跳转 |
| [requestAnimationFrame触发重定向](test_case/raf-redirect.html) | 时机/异步 | 渲染若干帧后才跳转 |
| [页面恢复（bfcache）时重定向](test_case/bfcache-pageshow.html) | 时机/异步 | pageshow 的 persisted 分支才跳转 |
| [长延迟重定向](test_case/long-delay.html) | 时机/异步 | 15 秒后才跳转 |
| [debugger反调试重定向](test_case/debugger-guard.html) | 时机/异步 | 跳转前插入 debugger 语句 |
| [iframe子页跳转](test_case/iframe-child-parent.html) | 框架/上下文 | 只有 iframe 内部导航，地址栏不变 |
| [iframe跳出到顶层](test_case/iframe-escape-parent.html) | 框架/上下文 | 内嵌页改写 top.location 带走整页 |
| [URL参数控制跳转目标](test_case/url-param-redirect.html) | 框架/上下文 | 目标由 url 参数决定 |
| [Fragment中携带跳转目标](test_case/hash-target.html) | 框架/上下文 | 目标藏在 # 片段中 |
| [多级Base64嵌套解码](test_case/nested-base64.html) | 代码混淆 | 两层 Base64 嵌套 |
| [十六进制转义字符串](test_case/hex-escape.html) | 代码混淆 | 目标以 \xNN 转义书写 |
| [Unicode转义字符串](test_case/unicode-escape.html) | 代码混淆 | 目标以 \uNNNN 转义书写 |
| [XOR编码还原目标地址](test_case/xor-decode.html) | 代码混淆 | 逐字符 XOR 后存成数组 |
| [动态加载外部脚本重定向](test_case/dynamic-script-load.html) | 代码混淆 | script 地址运行时拼接生成 |
| [同源脚本边界外的重定向](test_case/external-js-boundary.html) | 代码混淆 | 页面只暴露钩子，调度在外部脚本 |
| [资源加载完成触发重定向](test_case/image-onload.html) | 时机/异步 | 图片 load 回调后才跳转 |
| [requestIdleCallback空闲时重定向](test_case/idle-callback.html) | 时机/异步 | 浏览器空闲时段才跳转 |
| [base href改变相对路径解析](test_case/base-href.html) | 框架/上下文 | 相对目标按 base 解析到 sub/ 目录 |
| [诱饵：不会发生的跳转](test_case/decoy-redirect.html) | 误报测试 | 含 5 处死代码跳转，永不执行 |

所有用例最终都会跳转到统一的 [重定向成功页](test_case/redirected.html)，页面上会显示来源用例，便于确认跳转是否真的触发。首页支持按分类筛选用例。

## 在线体验

访问 [https://jsrei.github.io/page-redirect-goat](https://jsrei.github.io/page-redirect-goat) 体验在线版本。

## 部署说明

本项目使用GitHub Pages自动部署。

### 自动部署

当代码推送到`main`分支时，GitHub Actions会自动触发部署流程：

1. 检出最新代码
2. 配置GitHub Pages环境
3. 将整个仓库内容部署到GitHub Pages

无需任何手动操作，代码推送后几分钟内即可在GitHub Pages上查看最新版本。

### 手动部署

如需手动触发部署，可以：

1. 进入GitHub仓库
2. 点击"Actions"标签
3. 选择"Deploy to GitHub Pages"工作流
4. 点击"Run workflow"按钮并选择`main`分支

## 本地运行

1. 克隆这个仓库：
   ```
   git clone https://github.com/JSREI/page-redirect-goat.git
   ```

2. 进入项目目录：
   ```
   cd page-redirect-goat
   ```

3. 使用任何HTTP服务器运行，例如：
   ```
   # 如果你有Python
   python -m http.server 8080
   
   # 如果你有Node.js
   npx serve
   ```

4. 在浏览器中访问 `http://localhost:8080`

## 贡献

欢迎提交Pull Request添加新的测试用例或改进现有功能。

## GitHub Pages配置

要启用GitHub Pages部署，需要完成以下配置：

1. 进入仓库 **Settings** > **Pages**
2. 选择 **GitHub Actions** 作为部署源
3. 确保仓库设置了适当的权限允许Actions运行

## 关于我们

JSREI是一个专注于Web逆向工程研究的组织。欢迎加入社区交流群：

### 微信交流群

扫码加入逆向技术微信交流群：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016230653669.png" width="200">

### 个人微信

如群二维码过期，可以加我个人微信，发送【逆向群】拉你进群：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20231030132026541-7614065.png" width="200">

### Telegram交流群

[点此](https://t.me/jsreijsrei)或扫码加入TG交流群：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016231143315.png" width="200">

## 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。 