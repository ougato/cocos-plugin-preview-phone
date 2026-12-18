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
})(PhoneDefine || (exports.PhoneDefine = PhoneDefine = {}));
