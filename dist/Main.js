"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.methods = exports.get = void 0;
exports.load = load;
exports.unload = unload;
const PhoneDefine_js_1 = require("./shared/PhoneDefine.js");
const Legacy_js_1 = require("./creator2/Legacy.js");
const Publish_js_1 = require("./creator3/Publish.js");
const Boost_js_1 = require("./creator3/Boost.js");
const BoostDefine_js_1 = require("./creator3/BoostDefine.js");
// 浏览器入口使用与主进程相同的注册名
const name = PhoneDefine_js_1.PhoneDefine.NAME;
// 仅在 2.4 持有中间件的撤销方法
let removeLegacy;
// 当前 Creator 3.x 预览编译加速会话
let boost;
/**
 * 返回当前预览编译产物
 * @param {IncomingMessage} req 请求对象
 * @param {ServerResponse} res 响应对象
 * @param {boolean} isMap 是否请求源码映射
 */
function replyPack(req, res, isMap) {
    if (!boost) {
        res.setHeader("Cache-Control", "no-store");
        res.statusCode = 404;
        res.end();
        return;
    }
    boost.reply(req, res, isMap).catch((error) => {
        console.warn("[preview-phone] 预览加速请求失败", error instanceof Error ? error.message : String(error));
        if (!res.headersSent) {
            res.statusCode = 404;
        }
        res.end();
    });
}
// Creator 3.x 预览服务路由
exports.get = [
    {
        // 当前编译脚本请求
        url: BoostDefine_js_1.BoostDefine.SCRIPT_URL,
        /**
         * 返回合并编译脚本
         * @param {IncomingMessage} req 请求对象
         * @param {ServerResponse} res 响应对象
         */
        handle(req, res) {
            replyPack(req, res, false);
        },
    },
    {
        // 当前编译脚本的源码映射请求
        url: BoostDefine_js_1.BoostDefine.MAP_URL,
        /**
         * 返回当前合并脚本的源码映射
         * @param {IncomingMessage} req 请求对象
         * @param {ServerResponse} res 响应对象
         */
        handle(req, res) {
            replyPack(req, res, true);
        },
    },
];
// 编译事件由 Creator 3.x 清单注册
exports.methods = {
    /**
     * 编译开始时撤回旧脚本
     */
    compileStarted() {
        boost === null || boost === void 0 ? void 0 : boost.invalidate();
    },
    /**
     * 编译完成后异步更新合并脚本
     * @returns {Promise<void> | undefined} 组装任务或未启用
     */
    packFinished() {
        return boost === null || boost === void 0 ? void 0 : boost.publish();
    },
};
/**
 * 加载当前 Creator 版本对应的预览入口
 */
function load() {
    var _a, _b, _c, _d, _e, _f;
    try {
        if (!((_b = (_a = Editor.versions) === null || _a === void 0 ? void 0 : _a.CocosCreator) === null || _b === void 0 ? void 0 : _b.startsWith("2."))) {
            (0, Publish_js_1.install)(modernEntry());
            if (!boost && /^3\.8\.[0-8]$/.test((_f = (_d = (_c = Editor.App) === null || _c === void 0 ? void 0 : _c.version) !== null && _d !== void 0 ? _d : (_e = Editor.versions) === null || _e === void 0 ? void 0 : _e.CocosCreator) !== null && _f !== void 0 ? _f : "")) {
                boost = new Boost_js_1.default(Editor.Project.path);
                boost.publish().catch((error) => {
                    console.warn("[preview-phone] 预览加速未启用", error instanceof Error ? error.message : String(error));
                });
            }
            return;
        }
        const entry = `<script data-preview-toolbar="preview-phone-controls">{
            const entry = document.currentScript;
            const guard = document.getElementById("${PhoneDefine_js_1.PhoneDefine.STARTUP_GUARD_ID}") || document.createElement("style");
            guard.id = "${PhoneDefine_js_1.PhoneDefine.STARTUP_GUARD_ID}";
            guard.textContent = \`${PhoneDefine_js_1.PhoneDefine.STARTUP_STYLE}\`;

            if (!guard.isConnected) {
                document.head.append(guard);
            }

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
        removeLegacy !== null && removeLegacy !== void 0 ? removeLegacy : (removeLegacy = (0, Legacy_js_1.installLegacy)(entry));
    }
    catch (error) {
        (0, Publish_js_1.uninstall)();
        console.warn("[" + name + "]", error instanceof Error ? error.message : String(error));
    }
}
/**
 * 在浏览器首绘前加载并挂载 3.x 工具栏
 * @returns {string} 页面入口
 */
function modernEntry() {
    return `<script data-preview-toolbar="preview-phone-controls">{
        const entry = document.currentScript;
        const observer = new MutationObserver(mount);
        let preview;

        function release() {
            clearTimeout(timer);
            observer.disconnect();
            document.removeEventListener("preview-phone:module-ready", onReady);
            document.removeEventListener("error", onError, true);
            document.removeEventListener("DOMContentLoaded", mount);
            window.removeEventListener("pagehide", cancel);
        }

        function cancel() {
            release();
            const script = document.getElementById("preview-phone-module");
            script?.removeAttribute("blocking");
            script?.remove();
            entry.remove();
        }

        function mount() {
            const game = document.getElementById("GameDiv");
            if (!preview || !game?.querySelector("#GameCanvas") || !document.getElementById("view-select")
                || (document.readyState === "loading" && !game.parentElement?.nextElementSibling && !game.querySelector("#error"))) {
                return;
            }

            preview.start();
            if (!document.getElementById(entry.dataset.previewToolbar)) {
                cancel();
                return;
            }

            release();
            window.addEventListener("pagehide", () => preview.stop());
            window.addEventListener("pageshow", event => {
                if (event.persisted) {
                    preview.start();
                }
            });
        }

        function onReady(event) {
            preview = event.detail;
            mount();
        }

        function onError(event) {
            if (event.target.id === "preview-phone-module") {
                cancel();
            }
        }

        document.addEventListener("preview-phone:module-ready", onReady);
        document.addEventListener("error", onError, true);
        document.addEventListener("DOMContentLoaded", mount, { once: true });
        window.addEventListener("pagehide", cancel, { once: true });
        observer.observe(document.documentElement, { childList: true, subtree: true });
        const timer = setTimeout(cancel, ${PhoneDefine_js_1.PhoneDefine.PAGE_TIMEOUT_MS});

    }</script>
    <script id="preview-phone-module" type="module" async blocking="render">
        import { preview } from "./${name}/Preview.js";
        document.dispatchEvent(new CustomEvent("preview-phone:module-ready", { detail: preview }));
    </script>
    <% const boostRevision = process[Symbol.for('${BoostDefine_js_1.BoostDefine.REVISION_KEY}')]; if (boostRevision) { %>
    <script id="preview-phone-boost" type="module" async data-boost-revision="<%= boostRevision %>">
        import Boost from "./${name}/Boost.js";
        const revision = document.getElementById("preview-phone-boost").dataset.boostRevision;
        Boost.start("${BoostDefine_js_1.BoostDefine.SCRIPT_URL}?revision=" + revision, ${BoostDefine_js_1.BoostDefine.TIMEOUT_MS}, ${BoostDefine_js_1.BoostDefine.LIFETIME_MS});
    </script><% } %>`;
}
/**
 * 撤回当前预览入口
 */
function unload() {
    boost === null || boost === void 0 ? void 0 : boost.close();
    boost = undefined;
    removeLegacy === null || removeLegacy === void 0 ? void 0 : removeLegacy();
    removeLegacy = undefined;
    (0, Publish_js_1.uninstall)();
}
