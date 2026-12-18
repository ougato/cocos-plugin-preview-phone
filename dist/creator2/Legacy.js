"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.installLegacy = installLegacy;
const fs_1 = require("fs");
const path_1 = require("path");
const PhoneDefine_js_1 = require("../shared/PhoneDefine.js");
/**
 * 在 2.4 预览页面首绘前安装启动保护，仅提供手机预览的静态模块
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
    const serve = (req, res, next) => {
        var _a;
        const url = (_a = req.url) === null || _a === void 0 ? void 0 : _a.split("?")[0];
        if (req.method !== "GET" || !url) {
            next();
            return;
        }
        if (url === "/" && typeof res.send === "function") {
            const send = res.send;
            res.send = (data) => {
                res.send = send;
                const html = typeof data === "string" && list.includes(serve)
                    ? data.replace(/<\/head>/i, () => preload + entry + "</head>") : data;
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
