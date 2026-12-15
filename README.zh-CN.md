<div align="center">

# 页面重定向靶场 (Page Redirect Goat)

**用于练习识别与逆向各种页面重定向技术的靶场。**

[English](README.md) · [简体中文](README.zh-CN.md)

[![Stars](https://img.shields.io/github/stars/JSREI/page-redirect-goat?style=social)](https://github.com/JSREI/page-redirect-goat)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![在线体验](https://img.shields.io/badge/online-jsrei.github.io-1a73e8.svg)](https://jsrei.github.io/page-redirect-goat/)

[在线体验](https://jsrei.github.io/page-redirect-goat/) · [反馈问题](https://github.com/JSREI/page-redirect-goat/issues) · [参与贡献](CONTRIBUTING.md)

</div>

## 这是什么

页面重定向在真实 Web 应用中很常见：有时用于保护资源，有时用于隐藏或混淆爬虫流程。本项目提供了 **多种重定向技术的可运行示例**，帮助开发者和安全研究人员练习：

- 从页面上并不显眼的地方发现重定向
- 追踪跳转是在代码的 **哪里** 被触发的
- 区分真实跳转和死代码（误报）

每个用例最终都会跳转到统一的 [重定向成功页](test_case/redirected.html)，页面上会显示来源用例，方便确认跳转是否真的触发。

## 测试用例（共 72 个）

用例按技术分类，首页支持按分类筛选。

### 环境检测

| 用例 | 说明 |
| --- | --- |
| [DevTool 自动重定向](test_case/by-location.html) | 检测到开发者工具布局变化时跳转 |
| [环境条件判断重定向](test_case/conditional-redirect.html) | 仅当浏览器语言匹配时才跳转 |
| [headless 环境检测](test_case/headless-detect.html) | 仅在检测到自动化特征时跳转 |
| [Referer 条件重定向](test_case/referrer-gate.html) | 仅当请求带 Referer 时跳转 |
| [访问计数触发重定向](test_case/visit-counter.html) | 会话内第二次访问才跳转 |
| [Cookie 标记触发跳转](test_case/cookie-flag.html) | 存在 cookie 标记时才跳转 |
| [时间窗条件触发跳转](test_case/time-window.html) | 仅在偶数秒时间窗内跳转 |
| [复合：条件 + 多重编码](test_case/compound-guard.html) | 条件 + 字符编码 + 延迟三层叠加 |

### 表单提交

| 用例 | 说明 |
| --- | --- |
| [表单提交重定向](test_case/submit-form.html) | 在 `onsubmit` 中写入签名后提交 |
| [JS 表单提交重定向](test_case/submit-form-by-js.html) | JS 直接调用原生 `form.submit()` |
| [动态创建表单提交](test_case/dynamic-form.html) | 表单在运行时创建并立即提交 |

### DOM/静态

| 用例 | 说明 |
| --- | --- |
| [Meta 刷新重定向](test_case/meta-refresh.html) | 完全不含 JS，由 `meta refresh` 跳转 |
| [document.write 注入 Meta 刷新](test_case/document-write-meta.html) | 运行时写入 meta 标签，静态源码不可见 |
| [顶层窗口重定向](test_case/top-location.html) | 通过 `top.location` 跳出 iframe |
| [window.open 自我跳转](test_case/window-open.html) | 通过 `window.open(url, '_self')` 导航 |
| [location 对象直接赋值](test_case/location-object.html) | 直接给全局 `location` 对象赋值 |
| [document.location 别名](test_case/document-location.html) | 通过 `document.location` 别名导航 |
| [完整属性链](test_case/full-property-chain.html) | 标准 `window.location.href`，夹杂在噪声中 |

### 时序控制

| 用例 | 说明 |
| --- | --- |
| [location.replace 延迟重定向](test_case/location-replace.html) | 延迟执行 `location.replace`，不保留历史 |
| [多次链式重定向](test_case/chain-redirect.html) | 经中间页两次跳转 |
| [hashchange 间接触发重定向](test_case/hashchange-redirect.html) | 改 hash 与真正跳转的代码分离 |
| [静默跳转](test_case/silent-redirect.html) | 连续 `replace` 不在历史中留痕 |

### 时机/异步

| 用例 | 说明 |
| --- | --- |
| [postMessage 间接触发重定向](test_case/postmessage-redirect.html) | 跳转发生在 `message` 监听器里 |
| [MutationObserver 触发重定向](test_case/mutation-observer.html) | 由 DOM 变更触发跳转 |
| [requestAnimationFrame 触发重定向](test_case/raf-redirect.html) | 渲染 N 帧后才跳转 |
| [bfcache 页面恢复重定向](test_case/bfcache-pageshow.html) | 仅在 `pageshow` 的 `persisted` 分支执行 |
| [长延迟重定向](test_case/long-delay.html) | 15 秒后才跳转 |
| [debugger 反调试重定向](test_case/debugger-guard.html) | 跳转前插入 `debugger` 语句 |
| [资源加载完成触发重定向](test_case/image-onload.html) | 与图片 `load` 回调绑定 |
| [requestIdleCallback 空闲时重定向](test_case/idle-callback.html) | 在浏览器空闲时段执行 |
| [setInterval 反复跳转](test_case/setinterval-retry.html) | 每个周期重复一次尝试 |
| [跳转地址从网络配置读取](test_case/config-driven.html) | 运行时拉取 JSON 配置后从字段取目标 |
| [微任务中跳转](test_case/microtask-redirect.html) | 跳转在微任务队列中执行 |
| [ES 模块顶层 await 后跳转](test_case/module-tla.html) | 模块脚本顶层 await 之后才跳转 |
| [动态 import 执行跳转模块](test_case/dynamic-import.html) | 跳转逻辑位于动态导入的模块 |
| [错误回调触发跳转](test_case/onerror-redirect.html) | 由全局错误处理器触发跳转 |
| [未捕获拒绝触发跳转](test_case/unhandledrejection-redirect.html) | 由未处理的 Promise 拒绝触发 |

### 框架/上下文

| 用例 | 说明 |
| --- | --- |
| [iframe 子页跳转](test_case/iframe-child-parent.html) | 只有 iframe 内部导航，地址栏不变 |
| [iframe 跳出到顶层](test_case/iframe-escape-parent.html) | 内嵌页改写 `top.location` |
| [URL 参数控制跳转目标](test_case/url-param-redirect.html) | 目标来自 `url` 查询参数 |
| [Fragment 中携带跳转目标](test_case/hash-target.html) | 目标存放在 `#` 片段中 |
| [base href 改变相对路径解析](test_case/base-href.html) | 因 `<base>` 相对目标实际落在 `sub/` |
| [window.name 传递跳转目标](test_case/window-name.html) | 目标通过 `window.name` 跨导航传递 |
| [读取当前地址做条件判断](test_case/current-url-gate.html) | 仅当地址含 `go=1` 时才跳转 |
| [父页面驱动 iframe 跳转](test_case/parent-driven-iframe.html) | 父页主动改写子 iframe 的 location |
| [srcdoc 内嵌脚本跳出](test_case/srcdoc-escape.html) | 内联 `srcdoc` 脚本改写 `top.location` |

### 代码混淆

| 用例 | 说明 |
| --- | --- |
| [字符编码拼接 URL](test_case/charcode-location.html) | 用 `String.fromCharCode` 还原目标 |
| [Base64 + eval](test_case/eval-base64.html) | 语句经 Base64 解码后 `eval` |
| [new Function 构造执行](test_case/new-function.html) | 通过 `new Function` 构造并执行 |
| [字符串形式 setTimeout](test_case/string-timeout.html) | 跳转语句作为字符串传给 `setTimeout` |
| [字符串分段拼接 URL](test_case/string-concat.html) | URL 由数组片段拼接 |
| [方括号动态属性访问](test_case/bracket-notation.html) | 拆散 `location`/`href` 规避关键字搜索 |
| [外部 JS 文件中的重定向](test_case/external-js.html) | 跳转逻辑位于独立 JS 文件 |
| [多级 Base64 嵌套解码](test_case/nested-base64.html) | 两层 Base64 编码 |
| [十六进制转义字符串](test_case/hex-escape.html) | 目标以 `\xNN` 转义书写 |
| [Unicode 转义字符串](test_case/unicode-escape.html) | 目标以 `\uNNNN` 转义书写 |
| [XOR 编码还原目标地址](test_case/xor-decode.html) | 目标存为 XOR 后的数组 |
| [动态加载外部脚本重定向](test_case/dynamic-script-load.html) | script 地址运行时拼接生成 |
| [同源脚本边界外的重定向](test_case/external-js-boundary.html) | 页面只暴露钩子，调度在别处 |
| [Prototype 方法被覆写绕过 Hook](test_case/prototype-override.html) | 覆写 `String.prototype.concat` 使 Hook 失效 |
| [getter 劫持 location](test_case/getter-hijack.html) | 自定义 getter 遮蔽全局 `location` |
| [JSON 内嵌跳转地址](test_case/json-state.html) | 目标存放在 `application/json` 数据块 |
| [字符串反转还原目标地址](test_case/reversed-string.html) | 目标倒序存放，用 split/reverse/join 还原 |
| [atob 解码 + location.assign](test_case/atob-only.html) | Base64 只承载 URL，解码后 `assign` |
| [原始 setter 绕过属性代理](test_case/location-prototype-setter.html) | 替换 location 为代理后直接调用原始 setter |
| [Object.assign 批量写入 location](test_case/object-assign-location.html) | `Object.assign(location, {href})` 触发 setter |

### 用户交互

| 用例 | 说明 |
| --- | --- |
| [隐藏链接程序化点击](test_case/anchor-click.html) | JS 点击隐藏的 `<a>` 元素 |
| [鼠标移动触发重定向](test_case/mousemove-event.html) | 首次 `mousemove` 时触发 |
| [失焦事件触发重定向](test_case/blur-event.html) | 窗口失去焦点时触发 |
| [标签页隐藏后跳转](test_case/visibilitychange-redirect.html) | 标签页变为隐藏时触发 |
| [a 标签 target 属性替换](test_case/anchor-target-swap.html) | 改写 `a.target` 后自动点击链接 |

### 误报测试

| 用例 | 说明 |
| --- | --- |
| [诱饵：不会发生的跳转](test_case/decoy-redirect.html) | 含 5 处永不执行的死代码跳转 |

> 诱饵用例用于检验工具或规则是否会在不可达代码上误报重定向。

## 在线体验

访问 <https://jsrei.github.io/page-redirect-goat/>。

## 本地运行

1. 克隆仓库：

   ```bash
   git clone https://github.com/JSREI/page-redirect-goat.git
   cd page-redirect-goat
   ```

2. 用任意静态 HTTP 服务器运行：

   ```bash
   # Python
   python -m http.server 8080

   # Node.js
   npx serve
   ```

3. 在浏览器中访问 <http://localhost:8080>。

## 部署说明

站点通过 GitHub Pages 自动部署。

- **自动部署**：推送到 `main` 会触发 *Deploy to GitHub Pages* 工作流，把仓库内容发布到 `gh-pages` 分支，再由 Pages 以项目地址对外提供服务，无需手动操作。
- **手动部署**：进入仓库的 **Actions** 标签，选择 *Deploy to GitHub Pages*，在 `main` 上点击 **Run workflow**。

Pages 当前配置：
- 部署源：`gh-pages` 分支，路径 `/`
- 已强制启用 HTTPS

## 贡献

欢迎提交新用例、修复现有用例或改进文档。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 关于我们

JSREI 专注于 JavaScript 逆向工程研究。欢迎加入社区交流群：

**微信交流群**（扫码加入逆向技术微信交流群）：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016230653669.png" width="200">

**个人微信**（如群二维码过期，可以加我个人微信，发送【逆向群】拉你进群）：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20231030132026541-7614065.png" width="200">

**Telegram 交流群**：[点此加入](https://t.me/jsreijsrei) 或扫码加入：

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016231143315.png" width="200">

## 许可证

本项目采用 MIT 许可证 — 查看 [LICENSE](LICENSE)。
