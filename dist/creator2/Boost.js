"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.preloadLegacy = preloadLegacy;
exports.serveLoader = serveLoader;
exports.serveBundle = serveBundle;
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const path_1 = require("path");
const BoostDefine_js_1 = require("./BoostDefine.js");
/**
 * 返回普通文件的身份
 * @param {Stats} stat 文件状态
 * @returns {string} 文件身份或空字符串
 */
function stamp(stat) {
    return stat.isFile() ? [stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join(":") : "";
}
/**
 * 检查原生加载器和编译包身份
 * @param {string} project 当前工程目录
 * @param {string} version 当前 Creator 版本
 * @returns {Snapshot | undefined} 可提前下载的当前编译产物
 */
function snapshot(project, version) {
    if (!project || !BoostDefine_js_1.BoostDefine.VERSION.test(version)) {
        return undefined;
    }
    try {
        const directory = (0, path_1.join)(project, BoostDefine_js_1.BoostDefine.OUTPUT);
        const loaderPath = (0, path_1.join)(directory, BoostDefine_js_1.BoostDefine.LOADER);
        const bundlePath = (0, path_1.join)(directory, BoostDefine_js_1.BoostDefine.BUNDLE);
        const loaderStat = (0, fs_1.lstatSync)(loaderPath);
        const bundleStat = (0, fs_1.lstatSync)(bundlePath);
        const loaderStamp = stamp(loaderStat);
        const bundleStamp = stamp(bundleStat);
        if (!loaderStamp
            || !bundleStamp
            || loaderStat.size > BoostDefine_js_1.BoostDefine.MAX_LOADER_BYTES
            || bundleStat.size < BoostDefine_js_1.BoostDefine.MIN_BUNDLE_BYTES
            || bundleStat.size > BoostDefine_js_1.BoostDefine.MAX_BUNDLE_BYTES
            || bundleStat.mtimeMs > loaderStat.mtimeMs) {
            return undefined;
        }
        const loader = (0, fs_1.readFileSync)(loaderPath, "utf8");
        if (!loader.includes(BoostDefine_js_1.BoostDefine.BUNDLE_DECLARATION)
            || loader.split(BoostDefine_js_1.BoostDefine.LOADER_ANCHOR).length !== 2
            || loader.split(BoostDefine_js_1.BoostDefine.DOWNLOAD_ANCHOR).length !== 2
            || stamp((0, fs_1.lstatSync)(loaderPath)) !== loaderStamp
            || stamp((0, fs_1.lstatSync)(bundlePath)) !== bundleStamp) {
            return undefined;
        }
        const revision = (0, crypto_1.createHash)("sha256").update(JSON.stringify([project, version, loaderStamp, bundleStamp, loader])).digest("hex");
        return {
            loader: loader,
            bundlePath: bundlePath,
            loaderPath: loaderPath,
            loaderStamp: loaderStamp,
            bundleStamp: bundleStamp,
            size: bundleStat.size,
            revision: revision,
        };
    }
    catch {
        // 编译中或产物缺失时恢复原生加载
        return undefined;
    }
}
/**
 * 首次加载或编译更新时提前请求项目脚本
 * @param {string} url 编译包地址
 * @param {string} key 当前标签页的缓存标识键
 * @param {string} revision 当前编译轮次
 */
function preloadBundle(url, key, revision) {
    try {
        if (window.sessionStorage.getItem(key) === revision) {
            return;
        }
    }
    catch {
        // 存储不可用时仍执行首次加载流程
    }
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = url;
    document.head.appendChild(link);
}
/**
 * 提前下载当前编译包，失败时使用原生文本下载
 * 此函数序列化到原生加载器闭包，不依赖编辑器对象
 * @param {string} url 独立的编译包地址
 * @param {string} nativePath 原生编译包地址
 * @param {number} size 编译包体积，单位为字节
 * @param {string} revision 当前编译轮次
 * @param {string} key 当前标签页的缓存标识键
 * @param {string} suffix 原生编译包尾部标记
 * @param {number} timeout 下载等待上限，单位为毫秒
 * @param {Download} original 原生下载方法
 * @returns {Download} 单次下载入口
 */
function prefetch(url, nativePath, size, revision, key, suffix, timeout, original) {
    if (typeof XMLHttpRequest !== "function" || typeof TextEncoder !== "function") {
        return original;
    }
    let xhr;
    let pending;
    let isCancelled = false;
    let isConsumed = false;
    let isWarm = false;
    try {
        isWarm = window.sessionStorage.getItem(key) === revision;
    }
    catch {
        // 存储不可用时仍执行首次加载流程
    }
    if (!isWarm) {
        pending = requestBundle();
    }
    window.addEventListener("pagehide", cancel, {
        once: true,
    });
    /**
     * 发起当前轮次的单次文本下载
     * @returns {Promise<string | undefined>} 编译包或可回退的空值
     */
    function requestBundle() {
        return new Promise((resolve) => {
            const request = new XMLHttpRequest();
            xhr = request;
            request.open("GET", url, true);
            request.overrideMimeType("text/plain; charset=utf-8");
            request.timeout = timeout;
            /**
             * 解除请求回调并释放完整响应的引用
             * @param {string | undefined} source 验证通过的编译包
             */
            function finish(source) {
                request.onload = null;
                request.onerror = null;
                request.ontimeout = null;
                request.onabort = null;
                xhr = undefined;
                resolve(source);
            }
            request.onload = () => {
                let validated;
                try {
                    if (request.status !== 200 || request.getResponseHeader("X-Preview-Phone-Revision") !== revision) {
                        return;
                    }
                    const source = request.responseText;
                    if (!source.endsWith(suffix) || source.includes("\uFFFD")) {
                        return;
                    }
                    // ASCII 编译包直接核对字符长度，非 ASCII 编译包按 UTF-8 字节数核对
                    if (source.length === size || (source.length < size && new TextEncoder().encode(source).byteLength === size)) {
                        validated = source;
                    }
                }
                catch {
                    // 响应读取或转换失败时恢复原生加载
                }
                finally {
                    finish(validated);
                }
            };
            request.onerror = request.ontimeout = request.onabort = () => finish(undefined);
            request.send();
        }).catch(() => {
            xhr = undefined;
            return undefined;
        });
    }
    /**
     * 放弃提前下载并解除离页监听
     */
    function cancel() {
        isCancelled = true;
        xhr === null || xhr === void 0 ? void 0 : xhr.abort();
        xhr = undefined;
        pending = undefined;
        window.removeEventListener("pagehide", cancel);
    }
    /**
     * 在原生加载阶段消费一次提前下载的内容
     * @param {string} path 原生编译包地址
     * @param {DownloadCallback} callback 原生执行回调
     */
    function consume(path, callback) {
        if (isCancelled) {
            return;
        }
        if (isConsumed) {
            original(path, callback);
            return;
        }
        isConsumed = true;
        if (path !== nativePath) {
            xhr === null || xhr === void 0 ? void 0 : xhr.abort();
            xhr = undefined;
            pending = undefined;
            window.removeEventListener("pagehide", cancel);
            original(path, callback);
            return;
        }
        // 同轮次刷新在原生加载时机读取缓存，避免提前解码与引擎资源竞争
        const request = pending !== null && pending !== void 0 ? pending : requestBundle();
        pending = undefined;
        request.then((text) => {
            window.removeEventListener("pagehide", cancel);
            if (isCancelled) {
                return;
            }
            if (text === undefined) {
                try {
                    if (window.sessionStorage.getItem(key) === revision) {
                        window.sessionStorage.removeItem(key);
                    }
                }
                catch {
                    // 存储异常不影响原生回退
                }
                original(path, callback);
            }
            else {
                callback(null, text);
                try {
                    window.sessionStorage.setItem(key, revision);
                }
                catch {
                    // 存储异常不影响正常执行
                }
            }
        }).catch((error) => {
            // 原生脚本执行异常只报告一次，禁止重复执行
            setTimeout(() => {
                throw error;
            }, 0);
        });
    }
    return consume;
}
/**
 * 为识别出的原生预览页面登记当前轮次的加载器入口
 * @param {string} html 原生预览页面
 * @param {string} project 当前工程目录
 * @param {string} version 当前 Creator 版本
 * @returns {string} 带提前下载入口的页面或原始页面
 */
function preloadLegacy(html, project, version) {
    const loader = html.match(BoostDefine_js_1.BoostDefine.LOADER_TAG);
    if (BoostDefine_js_1.BoostDefine.BASE_TAG.test(html)
        || !loader
        || BoostDefine_js_1.BoostDefine.INTEGRITY.test(loader[0])
        || !BoostDefine_js_1.BoostDefine.BOOT_TAG.test(html)
        || !/<\/head>/i.test(html)) {
        return html;
    }
    const current = snapshot(project, version);
    if (!current) {
        return html;
    }
    const args = [BoostDefine_js_1.BoostDefine.PACK_URL + "?revision=" + current.revision, BoostDefine_js_1.BoostDefine.WARM_KEY, current.revision];
    const preload = `<script id="preview-phone-legacy-boost">(${preloadBundle.toString()})(${args.map(value => JSON.stringify(value)).join(",")});</script>`;
    return html.replace(/<\/head>/i, (tag) => preload + tag)
        .replace(BoostDefine_js_1.BoostDefine.LOADER_TAG, (tag) => tag.replace(BoostDefine_js_1.BoostDefine.LOADER_SRC, `$1?${BoostDefine_js_1.BoostDefine.QUERY}=${current.revision}$2`));
}
/**
 * 处理已登记的原生加载器请求，过期时交还原生服务
 * @param {URL} url 浏览器请求地址
 * @param {ServerResponse} res 预览服务响应
 * @param {string} project 当前工程目录
 * @param {string} version 当前 Creator 版本
 * @returns {boolean} 是否处理本次请求
 */
function serveLoader(url, res, project, version) {
    if (url.pathname !== BoostDefine_js_1.BoostDefine.LOADER_URL || !url.searchParams.has(BoostDefine_js_1.BoostDefine.QUERY)) {
        return false;
    }
    const current = snapshot(project, version);
    if (!current || url.searchParams.get(BoostDefine_js_1.BoostDefine.QUERY) !== current.revision) {
        return false;
    }
    const args = [
        BoostDefine_js_1.BoostDefine.PACK_URL + "?revision=" + current.revision,
        BoostDefine_js_1.BoostDefine.NATIVE_PATH,
        current.size,
        current.revision,
        BoostDefine_js_1.BoostDefine.WARM_KEY,
        BoostDefine_js_1.BoostDefine.BUNDLE_SUFFIX,
        BoostDefine_js_1.BoostDefine.TIMEOUT_MS,
    ];
    const entry = "const previewPhoneDownload = (" + prefetch.toString() + ")(" + args.map(value => JSON.stringify(value)).join(",") + ", downloadText);\n";
    const loader = current.loader.replace(BoostDefine_js_1.BoostDefine.LOADER_ANCHOR, entry + BoostDefine_js_1.BoostDefine.LOADER_ANCHOR)
        .replace(BoostDefine_js_1.BoostDefine.DOWNLOAD_ANCHOR, "previewPhoneDownload(formatPath(bundleScript), function (err, bundleSource) {");
    res.setHeader("Content-Type", "text/javascript; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(loader);
    return true;
}
/**
 * 按已验证的大小读取编译包，防止编译中途增长导致超限
 * @param {Snapshot} current 当前编译轮次
 * @returns {Promise<Buffer | undefined>} 完整编译包或空值
 */
async function readBundle(current) {
    const file = await fs_1.promises.open(current.bundlePath, "r");
    try {
        if (stamp(await file.stat()) !== current.bundleStamp) {
            return undefined;
        }
        const body = Buffer.allocUnsafe(current.size);
        const result = await file.read(body, 0, body.length, 0);
        if (result.bytesRead !== body.length || stamp(await file.stat()) !== current.bundleStamp) {
            return undefined;
        }
        return body;
    }
    finally {
        await file.close();
    }
}
/**
 * 返回本轮编译包原始内容，编译切换时拒绝发送
 * @param {URL} url 浏览器请求地址
 * @param {ServerResponse} res 预览服务响应
 * @param {string} project 当前工程目录
 * @param {string} version 当前 Creator 版本
 * @param {() => boolean} active 当前中间件是否仍注册
 * @returns {Promise<void>} 响应完成或回退时完成
 */
async function serveBundle(url, res, project, version, active) {
    const current = snapshot(project, version);
    if (current && current.revision === url.searchParams.get("revision")) {
        try {
            const body = await readBundle(current);
            if (body
                && stamp(await fs_1.promises.lstat(current.loaderPath)) === current.loaderStamp
                && stamp(await fs_1.promises.lstat(current.bundlePath)) === current.bundleStamp
                && active()
                && !res.destroyed) {
                res.setHeader("Content-Type", "text/javascript; charset=utf-8");
                res.setHeader("Cache-Control", "private, max-age=31536000, immutable");
                res.setHeader("X-Preview-Phone-Revision", current.revision);
                res.end(body);
                return;
            }
        }
        catch {
            // 编译轮次变化时由浏览器恢复原生下载
        }
    }
    if (!res.destroyed) {
        res.setHeader("Cache-Control", "no-store");
        res.statusCode = 404;
        res.end();
    }
}
