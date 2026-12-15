// 用例：同源脚本边界外的重定向（配套外部脚本）
// 说明：从页面暴露的全局钩子中读取目标，延迟后完成跳转。
(function () {
    var notify = window.__pgBoundaryNotify;
    var target = window.__pgBoundaryTarget;

    if (typeof notify === 'function') {
        notify(false);
    }

    setTimeout(function () {
        if (typeof notify === 'function') {
            notify(true);
        }
        if (target) {
            location.href = target;
        }
    }, 1800);
})();
