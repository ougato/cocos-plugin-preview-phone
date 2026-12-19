"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoostDefine = void 0;
// Creator 预览编译缓存与浏览器传输契约
var BoostDefine;
(function (BoostDefine) {
    // 小工程保持原生加载的最低脚本数量
    BoostDefine.MIN_CHUNKS = 16;
    // 同时读取的文件数
    BoostDefine.READ_CONCURRENCY = 16;
    // 单个脚本合并包上限，单位为字节
    BoostDefine.MAX_SCRIPT_BYTES = 16 * 1024 * 1024;
    // 源码映射上限，单位为字节
    BoostDefine.MAX_MAP_BYTES = 32 * 1024 * 1024;
    // 合并请求等待上限，单位为毫秒
    BoostDefine.TIMEOUT_MS = 750;
    // 首场景拦截保留上限，单位为毫秒
    BoostDefine.LIFETIME_MS = 15000;
    // 当前编译产物在模板中的会话标识
    BoostDefine.REVISION_KEY = "preview-phone.boost-revision";
    // 合并脚本的预览服务路径
    BoostDefine.SCRIPT_URL = "/preview-phone/compiled-pack.js";
    // 源码映射的预览服务路径
    BoostDefine.MAP_URL = "/preview-phone/compiled-pack.js.map";
    // Creator 的项目编译块格式
    BoostDefine.CHUNK_PATH = /^\.\/chunks\/[a-f0-9]{2}\/[a-f0-9]{40}\.js$/;
})(BoostDefine || (exports.BoostDefine = BoostDefine = {}));
