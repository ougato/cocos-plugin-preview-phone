"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneDefine = void 0;
// 两代预览入口共用的注册名和启动时限
var PhoneDefine;
(function (PhoneDefine) {
    // 页面就绪后等待模块的上限，单位为毫秒
    PhoneDefine.MODULE_TIMEOUT_MS = 1500;
    // 页面启动保护上限，单位为毫秒
    PhoneDefine.PAGE_TIMEOUT_MS = 8000;
    // 扩展注册名与预览资源目录
    PhoneDefine.NAME = "preview-phone";
    // 首绘保护样式的页面标识
    PhoneDefine.STARTUP_GUARD_ID = "preview-phone-startup-guard";
    // 挂载完成前保留正式工具栏背景和高度，并隐藏未完成布局的内容
    PhoneDefine.STARTUP_STYLE = `
        .toolbar:not(.hide):not(.preview-phone-toolbar) {
            box-sizing:border-box; height:52px; min-height:52px; flex:none; visibility:visible !important; opacity:1;
            background:oklch(0.2326 0.014 253.1);
            border-bottom:1px solid oklab(0.97807 -0.006599 -0.028239 / .10);
        }
        @media (max-width:900px) {
            .toolbar:not(.hide):not(.preview-phone-toolbar) { height:97px; min-height:97px; }
        }
        .toolbar > * { visibility:hidden !important; }
        #GameDiv { visibility:hidden !important; }
    `;
})(PhoneDefine || (exports.PhoneDefine = PhoneDefine = {}));
