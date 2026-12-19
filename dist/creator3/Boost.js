"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const path = require("path");
const BoostDefine_js_1 = require("./BoostDefine.js");
/**
 * 预览编译包
 */
class Boost {
    /**
     * 持有当前工程的预览编译目录
     * @param {string} project 工程根目录
     */
    constructor(project) {
        // 编译轮次
        this._generation = 0;
        // 复用上一次编译中的未变模块
        this._chunks = new Map();
        // 串行组装任务
        this._work = Promise.resolve();
        // 当前会话是否关闭
        this._isClosed = false;
        this._directory = path.join(project, "temp", "programming", "packer-driver", "targets", "preview");
    }
    /**
     * 编译开始时立即撤回旧产物
     */
    invalidate() {
        this._generation++;
        if (this._pack && Reflect.get(process, Symbol.for(BoostDefine_js_1.BoostDefine.REVISION_KEY)) === this._pack.revision) {
            Reflect.deleteProperty(process, Symbol.for(BoostDefine_js_1.BoostDefine.REVISION_KEY));
        }
        this._pack = undefined;
    }
    /**
     * 在编译结束后异步构造合并包
     * @returns {Promise<void>} 组装完成或回退原生加载时完成
     */
    publish() {
        if (this._isClosed) {
            return Promise.resolve();
        }
        this.invalidate();
        const generation = this._generation;
        this._work = this._work.then(async () => {
            if (generation !== this._generation) {
                return;
            }
            const pack = await this.makePack(generation);
            if (pack && generation === this._generation) {
                this._pack = pack;
                Reflect.set(process, Symbol.for(BoostDefine_js_1.BoostDefine.REVISION_KEY), pack.revision);
            }
        }).catch((error) => {
            if (generation === this._generation && this._pack === undefined
                && (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT")) {
                console.warn("[preview-phone] 预览加速回退", error instanceof Error ? error.message : String(error));
            }
        });
        return this._work;
    }
    /**
     * 返回当前有效轮次的脚本或源码映射
     * @param {IncomingMessage} req 浏览器请求
     * @param {ServerResponse} res 预览服务响应
     * @param {boolean} isMap 是否请求源码映射
     * @returns {Promise<void>} 响应发送完成时完成
     */
    async reply(req, res, isMap) {
        var _a;
        const pack = this._pack;
        const revision = new URL((_a = req.url) !== null && _a !== void 0 ? _a : "", "http://localhost").searchParams.get("revision");
        const [stamp, manifestStamp] = await Promise.all([
            this.stamp(path.join(this._directory, "main-record.json")),
            this.stamp(path.join(this._directory, "import-map.json")),
        ]).catch(() => ["", ""]);
        res.setHeader("Cache-Control", "no-store");
        if (!pack || this._pack !== pack || revision !== pack.revision || stamp !== pack.recordStamp
            || manifestStamp !== pack.manifestStamp) {
            res.statusCode = 404;
            res.end();
            return;
        }
        res.setHeader("Content-Type", isMap ? "application/json; charset=utf-8" : "text/javascript; charset=utf-8");
        res.end(isMap ? pack.map : pack.script);
    }
    /**
     * 释放当前会话及其编译包
     */
    close() {
        this._isClosed = true;
        this.invalidate();
        this._chunks.clear();
    }
    /**
     * 从编译清单读取同源项目模块
     * @param {number} generation 当前编译轮次
     * @returns {Promise<Pack | undefined>} 完整合并包或空值
     */
    async makePack(generation) {
        const record = path.join(this._directory, "main-record.json");
        const manifest = path.join(this._directory, "import-map.json");
        const before = await this.stamp(record);
        const manifestStamp = await this.stamp(manifest);
        const text = await fs_1.promises.readFile(manifest, "utf8");
        const parsed = JSON.parse(text);
        const urls = this.readUrls(parsed);
        if (!before || urls.length < BoostDefine_js_1.BoostDefine.MIN_CHUNKS) {
            this._chunks.clear();
            return undefined;
        }
        const chunks = [];
        const next = new Map();
        let cursor = 0;
        let scriptBytes = 0;
        let mapBytes = 0;
        let sourceBytes = 0;
        let sourceMapBytes = 0;
        let isTooLarge = false;
        const workers = Array.from({
            length: Math.min(BoostDefine_js_1.BoostDefine.READ_CONCURRENCY, urls.length),
        }, async () => {
            var _a, _b;
            while (cursor < urls.length && generation === this._generation && !isTooLarge) {
                const index = cursor++;
                const url = urls[index];
                const file = path.join(this._directory, url);
                const [scriptStamp, mapStamp] = await Promise.all([this.stamp(file), this.stamp(file + ".map")]);
                sourceBytes += Number((_a = scriptStamp.split("/")[1]) !== null && _a !== void 0 ? _a : 0);
                sourceMapBytes += Number((_b = mapStamp.split("/")[1]) !== null && _b !== void 0 ? _b : 0);
                if (sourceBytes > BoostDefine_js_1.BoostDefine.MAX_SCRIPT_BYTES || sourceMapBytes > BoostDefine_js_1.BoostDefine.MAX_MAP_BYTES) {
                    isTooLarge = true;
                    return;
                }
                const chunk = await this.readChunk(url, scriptStamp, mapStamp);
                scriptBytes += Buffer.byteLength(chunk.body);
                mapBytes += Buffer.byteLength(chunk.map);
                if (scriptBytes > BoostDefine_js_1.BoostDefine.MAX_SCRIPT_BYTES || mapBytes > BoostDefine_js_1.BoostDefine.MAX_MAP_BYTES) {
                    isTooLarge = true;
                    return;
                }
                chunks[index] = chunk;
                next.set(url, chunk);
            }
        });
        const results = await Promise.allSettled(workers);
        const failure = results.find(result => result.status === "rejected");
        if ((failure === null || failure === void 0 ? void 0 : failure.status) === "rejected") {
            throw failure.reason;
        }
        if (generation !== this._generation || isTooLarge || chunks.length !== urls.length
            || before !== await this.stamp(record) || manifestStamp !== await this.stamp(manifest)
            || text !== await fs_1.promises.readFile(manifest, "utf8")) {
            if (isTooLarge) {
                this._chunks.clear();
            }
            return undefined;
        }
        const revision = (0, crypto_1.randomBytes)(16).toString("hex");
        const header = "const definitions = new Map();\nfunction register(name, ...definition) { definitions.set(name, definition); }\n";
        const sections = [];
        let line = 2;
        for (const chunk of chunks) {
            if (chunk.map) {
                sections.push('{"offset":{"line":' + line + ',"column":0},"map":' + chunk.map + '}');
            }
            line += chunk.lines;
        }
        const pack = {
            revision: revision,
            recordStamp: before,
            manifestStamp: manifestStamp,
            script: header + chunks.map(chunk => chunk.body).join("\n") + "\nexport default definitions;\n//# sourceMappingURL="
                + BoostDefine_js_1.BoostDefine.MAP_URL + "?revision=" + revision + "\n",
            map: '{"version":3,"sections":[' + sections.join(",") + ']}',
        };
        if (generation !== this._generation) {
            return undefined;
        }
        if (Buffer.byteLength(pack.script) > BoostDefine_js_1.BoostDefine.MAX_SCRIPT_BYTES
            || Buffer.byteLength(pack.map) > BoostDefine_js_1.BoostDefine.MAX_MAP_BYTES) {
            this._chunks.clear();
            return undefined;
        }
        this._chunks = next;
        return pack;
    }
    /**
     * 校验导入映射并提取可合并的模块地址
     * @param {unknown} value 编译清单
     * @returns {string[]} 同源编译块路径
     */
    readUrls(value) {
        if (!value || typeof value !== "object" || !("imports" in value)) {
            return [];
        }
        const imports = [value.imports];
        if ("scopes" in value && value.scopes && typeof value.scopes === "object") {
            imports.push(...Object.values(value.scopes));
        }
        const urls = new Set();
        for (const group of imports) {
            if (!group || typeof group !== "object" || Array.isArray(group)) {
                return [];
            }
            for (const url of Object.values(group)) {
                if (typeof url === "string" && BoostDefine_js_1.BoostDefine.CHUNK_PATH.test(url)) {
                    urls.add(url);
                }
            }
        }
        return [...urls];
    }
    /**
     * 读取未变化的编译块或复用上轮内容
     * @param {string} url 编译清单中的模块路径
     * @param {string} scriptStamp 脚本文件身份
     * @param {string} mapStamp 映射文件身份
     * @returns {Promise<Chunk>} 编译块及对应源码映射
     */
    async readChunk(url, scriptStamp, mapStamp) {
        const file = path.join(this._directory, url);
        const cached = this._chunks.get(url);
        if (scriptStamp && (cached === null || cached === void 0 ? void 0 : cached.scriptStamp) === scriptStamp && cached.mapStamp === mapStamp) {
            return cached;
        }
        const source = await fs_1.promises.readFile(file, "utf8");
        if (!source.startsWith("System.register(")) {
            throw new Error("预览编译块格式不匹配");
        }
        const body = source.replace(/^System\.register\(/, "register(" + JSON.stringify("/scripting/x/" + url.slice(2)) + ", ")
            .replace(/^\/\/# sourceMappingURL=.*$/gm, "");
        const map = mapStamp ? JSON.stringify(JSON.parse(await fs_1.promises.readFile(file + ".map", "utf8"))) : "";
        if (scriptStamp !== await this.stamp(file) || mapStamp !== await this.stamp(file + ".map")) {
            throw new Error("编译块读取期间发生变化");
        }
        return {
            body: body,
            lines: body.split("\n").length,
            scriptStamp: scriptStamp,
            mapStamp: mapStamp,
            map: map,
        };
    }
    /**
     * 获取文件身份并区分缺失文件
     * @param {string} file 文件路径
     * @returns {Promise<string>} 文件身份或空字符串
     */
    async stamp(file) {
        try {
            const stat = await fs_1.promises.stat(file, {
                bigint: true,
            });
            return [stat.ino, stat.size, stat.mtimeNs, stat.ctimeNs].join("/");
        }
        catch (error) {
            if (error instanceof Error && "code" in error && error.code === "ENOENT") {
                return "";
            }
            throw error;
        }
    }
}
exports.default = Boost;
