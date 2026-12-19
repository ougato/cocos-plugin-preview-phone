"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoostDefine = void 0;
// Creator 2.4 原生预览加载契约
var BoostDefine;
(function (BoostDefine) {
    // 小工程保持原生请求的脚本包下限，单位为字节
    BoostDefine.MIN_BUNDLE_BYTES = 128 * 1024;
    // 提前下载的脚本包上限，单位为字节
    BoostDefine.MAX_BUNDLE_BYTES = 32 * 1024 * 1024;
    // 原生加载器清单大小上限，单位为字节
    BoostDefine.MAX_LOADER_BYTES = 1024 * 1024;
    // 提前下载等待上限，单位为毫秒
    BoostDefine.TIMEOUT_MS = 750;
    // 同一预览服务同时读取编译包的数量上限
    BoostDefine.MAX_REQUESTS = 2;
    // 原生 Quick Compile 编译产物目录
    BoostDefine.OUTPUT = "temp/quick-scripts/dst";
    // 原生编译清单
    BoostDefine.LOADER = "__quick_compile__.js";
    // 原生编译包
    BoostDefine.BUNDLE = "__qc_bundle__.js";
    // 原生 Quick Compile 编译包声明
    BoostDefine.BUNDLE_DECLARATION = "var bundleScript = 'preview-scripts/__qc_bundle__.js';";
    // 原生编译包的浏览器相对路径
    BoostDefine.NATIVE_PATH = "preview-scripts/" + BoostDefine.BUNDLE;
    // 原生预览加载器 URL
    BoostDefine.LOADER_URL = "/preview-scripts/" + BoostDefine.LOADER;
    // 独立的编译包请求路径
    BoostDefine.PACK_URL = "/preview-phone/legacy-bundle.js";
    // 原生加载器请求中的加速标记
    BoostDefine.QUERY = "preview-phone-revision";
    // 当前标签页已成功加载的原生编译轮次
    BoostDefine.WARM_KEY = "preview-phone:legacy-bundle-revision";
    // 原生加载器内部的唯一注入点
    BoostDefine.LOADER_ANCHOR = "window.__quick_compile_project__ = {";
    // 原生编译包下载调用的唯一匹配点
    BoostDefine.DOWNLOAD_ANCHOR = "downloadText(formatPath(bundleScript), function (err, bundleSource) {";
    // 原生编译包末尾的模块分隔符
    BoostDefine.BUNDLE_SUFFIX = "\n//------QC-SOURCE-SPLIT------\n";
    // 已实测的 Creator 2.4 版本
    BoostDefine.VERSION = /^2\.4\.(?:13|14|15)$/;
    // 原生预览的 Quick Compile 入口
    BoostDefine.LOADER_TAG = /<script\b[^>]*\ssrc\s*=\s*(["'])(?:\.\/|\/)?preview-scripts\/__quick_compile__\.js\1[^>]*>\s*<\/script>/i;
    // 原生加载器标签中的地址属性
    BoostDefine.LOADER_SRC = /(\ssrc\s*=\s*["'](?:\.\/|\/)?preview-scripts\/__quick_compile__\.js)(["'])/i;
    // 原生预览启动脚本
    BoostDefine.BOOT_TAG = /<script\b[^>]*\ssrc\s*=\s*(["'])(?:\.\/|\/)?app\/editor\/static\/preview-templates\/boot\.js\1[^>]*>/i;
    // 自定义资源基地址由模板自身负责
    BoostDefine.BASE_TAG = /<base\b/i;
    // 自定义脚本完整性校验由模板自身维护
    BoostDefine.INTEGRITY = /\sintegrity\s*=/i;
})(BoostDefine || (exports.BoostDefine = BoostDefine = {}));
