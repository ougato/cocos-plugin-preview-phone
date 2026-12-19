"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.installLegacy = installLegacy;
const fs_1 = require("fs");
const path_1 = require("path");
const PhoneDefine_js_1 = require("../shared/PhoneDefine.js");
const Boost_js_1 = require("./Boost.js");
const BoostDefine_js_1 = require("./BoostDefine.js");
/**
 * 在 2.4 预览页面首绘前安装启动保护并提供原生编译包
 * @param {string} entry 预览入口
 * @returns {() => void} 撤回本次注册
 */
function installLegacy(entry) {
    var _a;
    const list = (_a = Editor.PreviewServer) === null || _a === void 0 ? void 0 : _a.userMiddlewares;
    if (!Array.isArray(list)) {
        throw new Error("未找到 Creator 2.4 预览服务");
    }
    const prefix = "/" + PhoneDefine_js_1.PhoneDefine.NAME + "/";
    // 让浏览器在执行引擎脚本前并行请求模块，避免二次解析触发串行下载
    const modules = ["Capsule", "CapsuleDefine", "DeviceDefine", "Frame", "Toolbar", "WebDefine"];
    const preload = modules.map((file) => '<link rel="modulepreload" href="' + prefix + file + '.js">').join("");
    let requests = 0;
    const serve = (req, res, next) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        const url = (_a = req.url) === null || _a === void 0 ? void 0 : _a.split("?")[0];
        if (req.method !== "GET" || !url) {
            next();
            return;
        }
        if (url === BoostDefine_js_1.BoostDefine.LOADER_URL || url === BoostDefine_js_1.BoostDefine.PACK_URL) {
            const address = new URL((_b = req.url) !== null && _b !== void 0 ? _b : "", "http://localhost");
            const project = (_d = (_c = Editor.Project) === null || _c === void 0 ? void 0 : _c.path) !== null && _d !== void 0 ? _d : "";
            const version = (_f = (_e = Editor.versions) === null || _e === void 0 ? void 0 : _e.CocosCreator) !== null && _f !== void 0 ? _f : "";
            if (url === BoostDefine_js_1.BoostDefine.LOADER_URL) {
                if (!(0, Boost_js_1.serveLoader)(address, res, project, version)) {
                    next();
                }
                return;
            }
            if (requests >= BoostDefine_js_1.BoostDefine.MAX_REQUESTS) {
                res.setHeader("Cache-Control", "no-store");
                res.statusCode = 404;
                res.end();
                return;
            }
            requests++;
            (0, Boost_js_1.serveBundle)(address, res, project, version, () => list.includes(serve)).catch((error) => {
                console.warn("[preview-phone] 预览加速请求失败", error instanceof Error ? error.message : String(error));
                if (!res.headersSent) {
                    res.statusCode = 404;
                }
                res.end();
            }).finally(() => {
                requests--;
            });
            return;
        }
        if (url === "/" && typeof res.send === "function") {
            const project = (_h = (_g = Editor.Project) === null || _g === void 0 ? void 0 : _g.path) !== null && _h !== void 0 ? _h : "";
            const version = (_k = (_j = Editor.versions) === null || _j === void 0 ? void 0 : _j.CocosCreator) !== null && _k !== void 0 ? _k : "";
            const send = res.send;
            res.send = (data) => {
                res.send = send;
                const html = typeof data === "string" && list.includes(serve)
                    ? (0, Boost_js_1.preloadLegacy)(data.replace(/<\/head>/i, () => preload + entry + "</head>"), project, version) : data;
                return send.call(res, html);
            };
        }
        if (url.startsWith(prefix)) {
            const file = url.slice(prefix.length);
            if (file !== "Preview.js" && !modules.some((item) => item + ".js" === file)) {
                res.statusCode = 404;
                res.end();
                return;
            }
            try {
                const body = (0, fs_1.readFileSync)((0, path_1.join)(__dirname, "../web", file));
                res.setHeader("Content-Type", "text/javascript");
                res.setHeader("Cache-Control", "no-store");
                res.end(body);
            }
            catch {
                res.statusCode = 404;
                res.end();
            }
            return;
        }
        next();
    };
    list.push(serve);
    return () => {
        const index = list.indexOf(serve);
        if (index >= 0) {
            list.splice(index, 1);
        }
    };
}
