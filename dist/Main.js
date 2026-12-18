"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = load;
exports.unload = unload;
const PhoneDefine_js_1 = require("./shared/PhoneDefine.js");
const Legacy_js_1 = require("./creator2/Legacy.js");
const Publish_js_1 = require("./creator3/Publish.js");
// 浏览器入口使用与主进程相同的注册名
const name = PhoneDefine_js_1.PhoneDefine.NAME;
// 仅在 2.4 持有中间件的撤销方法
let removeLegacy;
/**
 * 并行加载工具栏模块，页面就绪后挂载
 */
function load() {
    var _a, _b;
    try {
        const entry = `<script data-preview-toolbar="preview-phone-controls">{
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
                document.removeEventListener("load", onBoot, true);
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

            let mounting = false;
            const mount = () => {
                if (mounting) {
                    return;
                }

                mounting = true;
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

            const start = () => {
                clearTimeout(timer);
                timer = setTimeout(cancel, ${PhoneDefine_js_1.PhoneDefine.MODULE_TIMEOUT_MS});
                mount();
            };

            // 2.4 在 boot.js 中同步填充设备，利用加载引擎的空档完成布局
            const onBoot = event => {
                if (event.target.tagName === "SCRIPT"
                    && event.target.src.endsWith("/preview-templates/boot.js")
                    && document.getElementById("opts-device")
                ) {
                    mount();
                }
            };

            document.addEventListener("load", onBoot, true);
            let timer = setTimeout(cancel, ${PhoneDefine_js_1.PhoneDefine.PAGE_TIMEOUT_MS});
            window.addEventListener("pagehide", cancel, {
                once: true,
            });
            window.addEventListener("load", start, {
                once: true,
            });
        }</script>`;
        if ((_b = (_a = Editor.versions) === null || _a === void 0 ? void 0 : _a.CocosCreator) === null || _b === void 0 ? void 0 : _b.startsWith("2.")) {
            removeLegacy !== null && removeLegacy !== void 0 ? removeLegacy : (removeLegacy = (0, Legacy_js_1.installLegacy)(entry));
        }
        else {
            (0, Publish_js_1.install)(entry);
        }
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
    removeLegacy === null || removeLegacy === void 0 ? void 0 : removeLegacy();
    removeLegacy = undefined;
    (0, Publish_js_1.uninstall)();
}
