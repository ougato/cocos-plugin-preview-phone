"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.install = install;
exports.uninstall = uninstall;
const crypto_1 = require("crypto");
const fs = require("fs");
const path = require("path");
const PhoneDefine_js_1 = require("./PhoneDefine.js");
const { name } = require("../../package.json");
const hook = '<% try { include("../extensions/' +
    name +
    '/package.json"); %><%- include("./' +
    name +
    '/entry.ejs") %><% } catch {} %>';
const owned = "\n        <%# " + name + ":begin %>" + hook + "<%# " + name + ":end %>";
const generated = "<%# Creator preview extensions %>";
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
    return !!stat && stat.isFile() && stat.nlink === 1;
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
            return generated + "\n" + fs.readFileSync(file, "utf8");
        }
    }
    throw new Error("找不到当前 Creator 的官方预览模板");
}
// 每个扩展只维护自己的入口。已有固定入口时不写项目模板
/**
 * 检查目录归属并安装本会话的预览入口
 * @param {string} script 脚本入口
 * @returns {string} 生成目录路径
 */
function install(script) {
    if (installed) {
        return installed.directory;
    }
    const entryBody = "<% if (process.pid === " + process.pid + ") { %>" + script + "<% } %>";
    const root = path.join(Editor.Project.path, "preview-template");
    const template = path.join(root, "index.ejs");
    const directory = path.join(root, name);
    if (fs.existsSync(path.join(root, "index.html"))) {
        throw new Error("index.html 覆盖了 Creator 预览模板");
    }
    const templateStat = statPath(template);
    const rootStat = statPath(root);
    if (rootStat?.isSymbolicLink()
        || (templateStat
            && !ordinary(template))) {
        throw new Error("预览模板路径冲突");
    }
    const current = templateStat ? fs.readFileSync(template, "utf8") : stock();
    const legacy = /^        <!-- preview-phone:start -->\r?\n        <script defer src="\.\/preview-phone\/preview\.js"><\/script>\r?\n        <!-- preview-phone:end -->\r?\n/m;
    const original = current.replace(legacy, "");
    const managed = original.includes("<%# creator-preview-entries-v1 %>");
    const early = /<\/head\s*>|<body(?:\s[^>]*)?>|<%-\s*include\(cocosToolBar[^%]*%>/i;
    const anchor = /<%-\s*include\(cocosTemplate[^%]*%>/;
    const html = /<\/body\s*>/gi;
    if (!managed
        && !original.includes(hook)
        && !early.test(original)
        && !anchor.test(original)
        && original.match(html)?.length !== 1) {
        throw new Error("模板缺少 Creator 启动入口或唯一的 body 结束标签，未修改模板");
    }
    if (original.split(hook).length > 2 || original.split("<%# creator-preview-entries-v1 %>").length > 2) {
        throw new Error("预览模板包含重复入口");
    }
    const line = original.includes(owned.replace("\n", "\r\n")) ? owned.replace("\n", "\r\n") : owned;
    const hasOwned = original.includes(line);
    const addition = !managed && (hasOwned || !original.includes(hook)) ? line : "";
    const marker = path.join(directory, ".gitignore");
    const signature = "# " + name + " generated\n*\n";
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
    const obsolete = [];
    if (statPath(directory)) {
        if (!fs.lstatSync(directory).isDirectory()) {
            throw new Error("生成目录不能是链接");
        }
        const managedFiles = ordinary(marker) && fs.readFileSync(marker, "utf8") === signature;
        const entries = fs.readdirSync(directory);
        const isLegacy = entries.includes("preview.js");
        const expected = isLegacy ? ["preview.js"] : [...files.keys()];
        if (entries.length
            && (!managedFiles
                || !entries.includes(".gitignore")
                || !entries.some((key) => key === "entry.ejs"
                    || key === "entry.ejs.tmp")
                || expected.some((key) => !entries.includes(key))
                || entries.length !== expected.length + 2)) {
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
            if (managedFiles
                && !isLegacy
                && (PhoneDefine_js_1.PhoneDefine.PREVIOUS_HASHES[previous] === hash
                    || PhoneDefine_js_1.PhoneDefine.TOOLBAR_HASHES[previous] === hash)) {
                obsolete.push(location);
                continue;
            }
            if (managedFiles
                && ((isLegacy
                    && PhoneDefine_js_1.PhoneDefine.GENERATED_HASHES[previous] === hash)
                    || (!isLegacy
                        && previous === "entry.ejs"
                        && checksum(previous, entryBody) === hash))) {
                obsolete.push(location);
            }
            else {
                throw new Error("保留已有文件，请检查 " + location);
            }
        }
    }
    fs.mkdirSync(directory, {
        recursive: true,
    });
    files.set(".gitignore", signature);
    files.set("entry.ejs", entryBody);
    installed = { directory: directory, template: template, addition: addition, files: files };
    try {
        for (const location of obsolete) {
            fs.unlinkSync(location);
        }
        for (const [file, body] of files) {
            const dest = path.join(directory, file);
            if (!fs.existsSync(dest)) {
                fs.writeFileSync(dest, body, {
                    flag: "wx",
                });
            }
        }
        // 自动模板将唯一入口移至工具栏解析前，固定入口和项目统一分发器保持原样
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
        return directory;
    }
    catch (error) {
        withdraw(true);
        throw error;
    }
}
/**
 * 仅撤回本会话未被修改的文件和模板片段
 */
function uninstall() {
    withdraw(false);
}
/**
 * 已由其他会话接管时保留整组文件
 * @param {boolean} rollback 是否正在撤销未完成的安装
 */
function withdraw(rollback) {
    if (!installed) {
        return;
    }
    const { directory, template, addition, files } = installed;
    installed = undefined;
    if (statPath(path.dirname(directory))?.isSymbolicLink()) {
        return;
    }
    const entry = path.join(directory, "entry.ejs");
    if (!statPath(directory)?.isDirectory()) {
        return;
    }
    if (!rollback
        && (!ordinary(entry)
            || fs.readFileSync(entry, "utf8") !== files.get("entry.ejs"))) {
        return;
    }
    if (addition && ordinary(template)) {
        const text = fs.readFileSync(template, "utf8");
        const next = text.replace(owned.replace("\n", "\r\n"), "").replace(owned, "");
        if (text !== next) {
            if (next.startsWith(generated) && next === stock()) {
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
