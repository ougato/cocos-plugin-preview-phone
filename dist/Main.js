"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = load;
exports.unload = unload;
const PhoneDefine_js_1 = require("./editor/PhoneDefine.js");
const Publish_js_1 = require("./editor/Publish.js");
// 浏览器入口使用与主进程相同的注册名
const name = PhoneDefine_js_1.PhoneDefine.NAME;
/**
 * 并行加载工具栏模块，页面就绪后挂载
 */
function load() {
    try {
        (0, Publish_js_1.install)(`<script data-preview-toolbar="preview-phone-controls">{
            const entry = document.currentScript;
            const guard = document.createElement("style");
            guard.textContent = ".toolbar { visibility: hidden !important; }";

            try {
                if (JSON.parse(localStorage.getItem("${name}:settings"))?.mode === "phone") {
                    guard.textContent += "#GameDiv { visibility: hidden !important; }";
                }
            } catch {
                // 存储不可用时沿用原生视口
            }

            document.head.append(guard);

            const release = () => {
                clearTimeout(timer);
                window.removeEventListener("pagehide", cancel);
                window.removeEventListener("load", start);
                guard.remove();
            };

            const cancel = () => {
                release();
                entry.remove();
            };

            const loading = import("./${name}/Preview.js").catch(error => {
                cancel();
                console.warn("[${name}] 未加载", error.message);
            });

            const start = () => {
                clearTimeout(timer);
                timer = setTimeout(cancel, ${PhoneDefine_js_1.PhoneDefine.MODULE_TIMEOUT_MS});
                loading.then(module => {
                    if (!module || !entry.isConnected) {
                        release();
                        return;
                    }

                    const { preview } = module;
                    preview.start();

                    if (!document.getElementById(entry.dataset.previewToolbar)) {
                        cancel();
                        return;
                    }

                    window.addEventListener("pagehide", () => preview.stop());
                    window.addEventListener("pageshow", event => {
                        if (event.persisted) {
                            preview.start();
                        }
                    });
                    release();
                }).catch(error => {
                    cancel();
                    console.warn("[${name}] 未加载", error.message);
                });
            };

            let timer = setTimeout(cancel, ${PhoneDefine_js_1.PhoneDefine.PAGE_TIMEOUT_MS});
            window.addEventListener("pagehide", cancel, {
                once: true,
            });
            window.addEventListener("load", start, {
                once: true,
            });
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
