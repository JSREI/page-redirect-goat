// 用例：动态加载外部脚本重定向（被动态引入的脚本）
// 说明：由动态 loader 拉取执行，静态 HTML 中不存在对该文件的显式引用。
// 注意：动态脚本可能在 DOMContentLoaded 之后才执行，不能依赖该事件。
setTimeout(function () {
    location.href = 'redirected.html?case=dynamic-script-load';
}, 1500);
