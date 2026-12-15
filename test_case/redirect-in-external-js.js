// 用例：外部 JS 文件中的重定向
// 说明：页面本身没有跳转代码，真正的重定向逻辑位于这个独立文件中。
// 逆向提示：需要在全局脚本列表中搜索 location 相关赋值，或对 location.href 的 setter 下断点。
window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        window.location.href = 'redirected.html?case=external-js';
    }, 2000);
});
