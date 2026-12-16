"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = load;
exports.unload = unload;
const Publish_js_1 = require("./editor/Publish.js");
const { name } = require("../package.json");
/**
 * 在 Creator 启动预览后异步加载工具栏
 */
function load() {
    try {
        (0, Publish_js_1.install)(`<script data-preview-toolbar="preview-phone-controls">{
            const entry = document.currentScript;
            window.addEventListener("load", () => {
                import("./${name}/Preview.js").catch(error => {
                    entry.remove();
                    console.warn("[${name}] 未加载", error.message);
                });
            }, {once:true});
        }</script>`);
    }
    catch (error) {
        (0, Publish_js_1.uninstall)();
        console.warn("[" + name + "]", error instanceof Error ? error.message : String(error));
    }
}
/**
 * 撤回当前预览入口
 */
function unload() {
    (0, Publish_js_1.uninstall)();
}
