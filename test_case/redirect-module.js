// 用例：动态 import() 执行跳转模块（被导入的模块）
// 说明：模块被 import() 动态加载后执行，在这里完成跳转。
setTimeout(function () {
    location.href = 'redirected.html?case=dynamic-import';
}, 1200);
