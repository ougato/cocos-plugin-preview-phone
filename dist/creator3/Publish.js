"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.install = install;
exports.uninstall = uninstall;
const crypto_1 = require("crypto");
const fs = require("fs");
const path = require("path");
const PhoneDefine_js_1 = require("../shared/PhoneDefine.js");
const TemplateDefine_js_1 = require("./TemplateDefine.js");
// 未安装或已卸载时为空
let installed;
/**
 * 计算生成文件的归属摘要
 * @param {string} file 文件路径
 * @param {string} body 文件内容
 * @returns {string} 归属校验摘要
 */
function checksum(file, body) {
    let text = body.replace(/\r\n/g, "\n");
    if (file === "entry.ejs") {
        text = text.replace(/process\.pid === [0-9]+/, "process.pid === PID");
    }
    return (0, crypto_1.createHash)("sha256").update(text).digest("hex");
}
/**
 * 查询路径自身，仅允许目标不存在
 * @param {string} file 待检查路径
 * @returns {fs.Stats | undefined} 路径属性或空值
 */
function statPath(file) {
    try {
        return fs.lstatSync(file);
    }
    catch (error) {
        if (!(error instanceof Error)
            || !("code" in error)
            || error.code !== "ENOENT") {
            throw error;
        }
        return undefined;
    }
}
/**
 * 判断路径是否为无其他硬链接的普通文件
 * @param {string} file 文件路径
 * @returns {boolean} 路径是否为无其他硬链接的普通文件
 */
function ordinary(file) {
    const stat = statPath(file);
    if (!stat || !stat.isFile()) {
        return false;
    }
    return stat.nlink === 1;
}
/**
 * 读取当前编辑器的预览模板
 * @returns {string} 官方模板及归属标记
 */
function stock() {
    const candidates = [
        Editor.App.path,
        ...["app.asar", "app.asar.unpacked"].map((file) => process.resourcesPath && path.join(process.resourcesPath, file)),
    ];
    for (const root of candidates.filter(Boolean)) {
        if (!root) {
            continue;
        }
        const file = path.join(root, "builtin", "preview", "static", "views", "index.ejs");
        if (fs.existsSync(file)) {
            return TemplateDefine_js_1.TemplateDefine.GENERATED + "\n" + fs.readFileSync(file, "utf8");
        }
    }
    throw new Error("找不到当前 Creator 的官方预览模板");
}
/**
 * 检查目录归属并安装本会话的预览入口
 * @param {string} script 脚本入口
 * @returns {string} 生成目录路径
 */
function install(script) {
    var _a;
    if (installed) {
        return installed.directory;
    }
    const root = path.join(Editor.Project.path, "preview-template");
    const template = path.join(root, "index.ejs");
    const directory = path.join(root, PhoneDefine_js_1.PhoneDefine.NAME);
    if (fs.existsSync(path.join(root, "index.html"))) {
        throw new Error("index.html 覆盖了 Creator 预览模板");
    }
    const templateStat = statPath(template);
    const rootStat = statPath(root);
    if ((rootStat === null || rootStat === void 0 ? void 0 : rootStat.isSymbolicLink())
        || (templateStat
            && !ordinary(template))) {
        throw new Error("预览模板路径冲突");
    }
    const current = templateStat ? fs.readFileSync(template, "utf8") : stock();
    const legacy = /^        <!-- preview-phone:start -->\r?\n        <script defer src="\.\/preview-phone\/preview\.js"><\/script>\r?\n        <!-- preview-phone:end -->\r?\n/m;
    const original = current.replace(legacy, "");
    const managed = original.includes(TemplateDefine_js_1.TemplateDefine.DISPATCHER);
    const entryBody = "<% if (process.pid === " + process.pid + ") { %>"
        + (managed
            ? '<% if (typeof previewPhoneGuardOnly !== "undefined" && previewPhoneGuardOnly'
                + ' && Editor.Package.getPackages({}).some(pkg => pkg?.name === "' + PhoneDefine_js_1.PhoneDefine.NAME + '"'
                + ' && pkg.enable && !pkg.invalid && Number.isInteger(pkg.info?.previewOrder)'
                + ' && pkg.info.previewOrder >= 0 && pkg.info.previewOrder <= 999'
                + ' && typeof pkg.path === "string"'
                + ' && pkg.path.replace(/\\\\/g, "/") === Editor.Project.path.replace(/\\\\/g, "/") + "/extensions/" + pkg.name)) { %>'
            : "")
        + script + (managed ? "<% } %>" : "") + "<% } %>";
    const early = /<\/head\s*>|<body(?:\s[^>]*)?>|<%-\s*include\(cocosToolBar[^%]*%>/i;
    const anchor = /<%-\s*include\(cocosTemplate[^%]*%>/;
    const html = /<\/body\s*>/gi;
    if (!managed
        && !original.includes(TemplateDefine_js_1.TemplateDefine.HOOK)
        && !early.test(original)
        && !anchor.test(original)
        && ((_a = original.match(html)) === null || _a === void 0 ? void 0 : _a.length) !== 1) {
        throw new Error("模板缺少 Creator 启动入口或唯一的 body 结束标签，未修改模板");
    }
    if (original.split(TemplateDefine_js_1.TemplateDefine.HOOK).length > 2
        || original.split(TemplateDefine_js_1.TemplateDefine.GUARD_OWNED.trim()).length > 2
        || original.split(TemplateDefine_js_1.TemplateDefine.DISPATCHER).length > 2) {
        throw new Error("预览模板包含重复入口");
    }
    const owned = managed ? TemplateDefine_js_1.TemplateDefine.GUARD_OWNED : TemplateDefine_js_1.TemplateDefine.OWNED;
    const windowsLine = owned.replace("\n", "\r\n");
    const line = original.includes(windowsLine) ? windowsLine : owned;
    const hasOwned = original.includes(line);
    const needsHook = managed || hasOwned || !original.includes(TemplateDefine_js_1.TemplateDefine.HOOK);
    const addition = needsHook ? line : "";
    const marker = path.join(directory, ".gitignore");
    const signature = "# " + PhoneDefine_js_1.PhoneDefine.NAME + " generated\n*\n";
    const source = path.join(__dirname, "..", "web");
    const files = new Map();
    for (const file of fs.readdirSync(source)) {
        if (file === "package.json") {
            continue;
        }
        if (!/^[A-Z]\w*\.js$/.test(file)) {
            throw new Error("静态文件名异常 " + file);
        }
        files.set(file, fs.readFileSync(path.join(source, file), "utf8"));
    }
    const obsolete = new Map();
    if (statPath(directory)) {
        if (!fs.lstatSync(directory).isDirectory()) {
            throw new Error("生成目录不能是链接");
        }
        const managedFiles = ordinary(marker) && fs.readFileSync(marker, "utf8") === signature;
        const entries = fs.readdirSync(directory);
        const isLegacy = entries.includes("preview.js");
        const prior = Object.keys(TemplateDefine_js_1.TemplateDefine.PHONE_HASHES);
        const oldLayout = entries.length === prior.length + 2 && prior.every((key) => entries.includes(key));
        const beforeBoost = [...files.keys()].filter(file => file !== "Boost.js");
        const previousLayout = entries.length === beforeBoost.length + 2
            && beforeBoost.every(file => entries.includes(file));
        const expected = isLegacy ? ["preview.js"] : oldLayout ? prior : previousLayout ? beforeBoost : [...files.keys()];
        const hasEntry = entries.includes("entry.ejs") || entries.includes("entry.ejs.tmp");
        const incomplete = !managedFiles
            || !entries.includes(".gitignore")
            || !hasEntry
            || expected.some((key) => !entries.includes(key))
            || entries.length !== expected.length + 2;
        if (entries.length && incomplete) {
            throw new Error("生成目录不完整或有额外文件，保留原目录");
        }
        for (const file of entries) {
            const location = path.join(directory, file);
            if (!ordinary(location)) {
                throw new Error("生成路径冲突 " + file);
            }
            const body = fs.readFileSync(location, "utf8");
            if (managedFiles
                && (file === ".gitignore"
                    || files.get(file) === body)) {
                continue;
            }
            const expectedBody = files.get(file);
            // Git 检出可能转换换行，保留等价文件的原始字节供卸载核对
            if (managedFiles
                && expectedBody !== undefined
                && checksum(file, expectedBody) === checksum(file, body)) {
                files.set(file, body);
                continue;
            }
            const previous = file === "entry.ejs.tmp" ? "entry.ejs" : file;
            const hash = checksum(previous, body);
            const knownModule = TemplateDefine_js_1.TemplateDefine.FIRST_PAINT_RELEASE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.BEFORE_BOOST_MODULE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.FIRST_PAINT_VERIFIED_HASHES[previous] === hash
                || (previous === "entry.ejs" && TemplateDefine_js_1.TemplateDefine.BEFORE_BOOST_ENTRY_HASHES.includes(hash))
                || (oldLayout && TemplateDefine_js_1.TemplateDefine.PHONE_HASHES[previous] === hash)
                || (previous === "entry.ejs" && TemplateDefine_js_1.TemplateDefine.STARTUP_RELEASE_HASH === hash)
                || (previous === "WebDefine.js" && TemplateDefine_js_1.TemplateDefine.STARTUP_STYLE_RELEASE_HASH === hash)
                || (previous === "Preview.js" && TemplateDefine_js_1.TemplateDefine.NORMAL_VIEWPORT_RELEASE_HASH === hash)
                || (previous === "Preview.js" && TemplateDefine_js_1.TemplateDefine.VIEWPORT_RELEASE_HASH === hash)
                || TemplateDefine_js_1.TemplateDefine.MENU_RELEASE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.CAPSULE_RELEASE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.STABLE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.RELEASE_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.PREVIOUS_HASHES[previous] === hash
                || TemplateDefine_js_1.TemplateDefine.TOOLBAR_HASHES[previous] === hash;
            const currentEntry = previous === "entry.ejs" && checksum(previous, entryBody) === hash;
            const replaceable = isLegacy
                ? TemplateDefine_js_1.TemplateDefine.GENERATED_HASHES[previous] === hash
                : knownModule || currentEntry;
            if (!managedFiles || !replaceable) {
                throw new Error("保留已有文件，请检查 " + location);
            }
            obsolete.set(location, body);
        }
    }
    fs.mkdirSync(directory, {
        recursive: true,
    });
    files.set(".gitignore", signature);
    files.set("entry.ejs", entryBody);
    const created = new Map();
    try {
        for (const location of obsolete.keys()) {
            fs.unlinkSync(location);
        }
        for (const [file, body] of files) {
            const dest = path.join(directory, file);
            if (!fs.existsSync(dest)) {
                fs.writeFileSync(dest, body, {
                    flag: "wx",
                });
                created.set(dest, body);
            }
        }
        // 在模板头部提前挂载，避免等到引擎加载完成
        let next = original;
        if (addition && early.test(original)) {
            const base = hasOwned ? original.replace(line, "") : original;
            next = base.replace(early, (match) => addition + match);
        }
        else if (addition && !hasOwned) {
            next = anchor.test(original)
                ? original.replace(anchor, (match) => match + addition)
                : original.replace(html, (match) => addition + match);
        }
        if (next !== current) {
            fs.writeFileSync(template, next, {
                flag: templateStat ? "w" : "wx",
            });
        }
        installed = {
            directory: directory,
            template: template,
            addition: addition,
            files: files,
        };
        return directory;
    }
    catch (error) {
        // 仅撤销本次创建的文件，保留未变的模块和并发写入的内容
        for (const [dest, body] of created) {
            if (ordinary(dest) && fs.readFileSync(dest, "utf8") === body) {
                fs.unlinkSync(dest);
            }
        }
        for (const [dest, body] of obsolete) {
            if (!statPath(dest)) {
                fs.writeFileSync(dest, body, { flag: "wx" });
            }
        }
        if (!fs.readdirSync(directory).length) {
            fs.rmdirSync(directory);
        }
        throw error;
    }
}
/**
 * 仅撤回本会话未被修改的文件和模板片段
 */
function uninstall() {
    var _a, _b;
    if (!installed) {
        return;
    }
    const { directory, template, addition, files } = installed;
    installed = undefined;
    if ((_a = statPath(path.dirname(directory))) === null || _a === void 0 ? void 0 : _a.isSymbolicLink()) {
        return;
    }
    const entry = path.join(directory, "entry.ejs");
    if (!((_b = statPath(directory)) === null || _b === void 0 ? void 0 : _b.isDirectory())) {
        return;
    }
    if (!ordinary(entry)
        || fs.readFileSync(entry, "utf8") !== files.get("entry.ejs")) {
        return;
    }
    if (addition && ordinary(template)) {
        const text = fs.readFileSync(template, "utf8");
        const owned = addition.replace(/\r\n/g, "\n");
        const next = text.replace(owned.replace("\n", "\r\n"), "").replace(owned, "");
        if (text !== next) {
            if (next.startsWith(TemplateDefine_js_1.TemplateDefine.GENERATED) && next === stock()) {
                fs.unlinkSync(template);
            }
            else {
                fs.writeFileSync(template, next);
            }
        }
    }
    for (const [file, body] of files) {
        const location = path.join(directory, file);
        if (ordinary(location) && fs.readFileSync(location, "utf8") === body) {
            fs.unlinkSync(location);
        }
        else if (fs.existsSync(location)) {
            console.warn("[preview-phone] 保留已修改文件", location);
        }
    }
    if (!fs.readdirSync(directory).length) {
        fs.rmdirSync(directory);
    }
}
