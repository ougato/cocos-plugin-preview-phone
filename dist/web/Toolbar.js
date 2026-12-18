import { DeviceDefine } from "./DeviceDefine.js";
import { WebDefine } from "./WebDefine.js";
/**
 * 读取插件自建的控件
 * @param {HTMLElement} root 容器
 * @param {string} selector 选择器
 * @returns {T} 匹配的控件
 */
function element(root, selector) {
    const child = root.querySelector(selector);
    if (!child) {
        throw new Error("缺少控件 " + selector);
    }
    return child;
}
/**
 * 复用原生控件并保留已有事件
 */
export default class Toolbar {
    /**
     * 安装工具栏并登记每一步恢复操作
     * @param {HTMLElement} toolbar 原生工具栏
     * @param {HTMLElement} game 游戏容器
     * @param {HTMLElement} view 原生设备选择
     * @param {Array<() => void>} undo 逆序清理操作
     * @returns {Controls} 已挂载控件
     */
    static mount(toolbar, game, view, undo) {
        const deviceItem = view.parentElement;
        if (!deviceItem) {
            throw new Error("找不到设备栏");
        }
        /**
         * 记录原生控件的位置
         * @param {Element} item 待移动控件
         */
        function move(item) {
            const marker = document.createComment("preview-phone");
            item.before(marker);
            undo.push(() => marker.replaceWith(item));
        }
        const style = document.createElement("style");
        style.textContent = WebDefine.STYLE;
        undo.push(() => style.remove());
        const attributes = ["title", "aria-label", "aria-hidden", "aria-pressed", "data-preview-grid"];
        for (const control of [
            toolbar,
            ...toolbar.querySelectorAll("button, input, span, select, #btn-rotate"),
        ]) {
            const values = attributes.map((key) => control.getAttribute(key));
            const label = control.matches(".toolbar > span.item, .item:has(> #input-set-fps) > span") && !control.childElementCount
                ? control.textContent
                : null;
            const icon = control.style.getPropertyValue("--preview-toolbar-icon");
            const resume = control.style.getPropertyValue("--preview-resume-icon");
            /**
             * 还原当前控件的可访问属性、图标和文字
             */
            function restoreControl() {
                for (const [index, key] of attributes.entries()) {
                    const value = values[index];
                    if (value === null) {
                        control.removeAttribute(key);
                    }
                    else {
                        control.setAttribute(key, value);
                    }
                }
                control.style.setProperty("--preview-toolbar-icon", icon);
                control.style.setProperty("--preview-resume-icon", resume);
                control.classList.remove("preview-toolbar-icon", "preview-phone-toolbar", "preview-tools-open", "preview-phone-model-active");
                if (label !== null) {
                    control.textContent = label;
                }
            }
            undo.push(restoreControl);
        }
        Toolbar.restoreLabels(toolbar, view);
        document.head.append(style);
        toolbar.dataset.previewGrid = "";
        toolbar.classList.add("preview-phone-toolbar");
        toolbar.querySelector("#btn-rotate")?.setAttribute("title", "旋转预览");
        /**
         * 将工具栏图形转为 CSS 蒙版
         * @param {string} shape 内置图形路径
         * @returns {string} 内嵌图标地址
         */
        function iconUrl(shape) {
            return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`)}")`;
        }
        const icons = [
            ["#btn-show-fps", "性能统计", `<path d="M3 12h4l3-7 4 14 3-7h4"/>`],
            [
                "#btn-pause",
                "暂停 / 继续",
                `<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>`,
            ],
            ["#btn-step", "单步运行", `<path d="m5 5 10 7-10 7zM19 5v14"/>`],
            [
                ":scope > span.item",
                "调试级别",
                `<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>`,
            ],
        ];
        for (const [selector, label, shape] of icons) {
            for (const control of toolbar.querySelectorAll(selector)) {
                // Creator 初始化性能统计时会读取按钮的完整类名
                if (control.id !== "btn-show-fps") {
                    control.classList.add("preview-toolbar-icon");
                }
                control.style.setProperty("--preview-toolbar-icon", iconUrl(shape));
                control.title = label;
                if (control.tagName === "BUTTON") {
                    control.setAttribute("aria-label", label);
                }
            }
        }
        toolbar
            .querySelector("#btn-pause")
            ?.style.setProperty("--preview-resume-icon", iconUrl(`<path d="m8 5 12 7-12 7z"/>`));
        /**
         * 同步原生按钮的按下状态
         * @param {MutationRecord[]} changes 类名变化记录
         */
        function syncPressed(changes) {
            for (const { target } of changes) {
                if (!(target instanceof HTMLElement)) {
                    continue;
                }
                target.setAttribute("aria-pressed", String(target.classList.contains("checked")));
            }
        }
        const toggleState = new MutationObserver(syncPressed);
        undo.push(() => toggleState.disconnect());
        for (const button of toolbar.querySelectorAll("#btn-show-fps, #btn-pause")) {
            button.setAttribute("aria-pressed", String(button.classList.contains("checked")));
            toggleState.observe(button, {
                attributes: true,
                attributeFilter: ["class"],
            });
        }
        toolbar.querySelector("#opts-debug-mode")?.setAttribute("aria-label", "调试级别");
        toolbar.querySelector("#input-set-fps")?.setAttribute("aria-label", "目标帧率");
        // Creator 3.x 的自绘列表不会自动滚动到当前机型
        const deviceMenu = view.querySelector(".options");
        if (deviceMenu) {
            const selection = new MutationObserver(() => {
                if (deviceMenu.hasAttribute("open")) {
                    deviceMenu.querySelector("li.selected")?.scrollIntoView({ block: "center", inline: "nearest" });
                }
            });
            selection.observe(deviceMenu, { attributeFilter: ["open"] });
            undo.push(() => selection.disconnect());
        }
        const debugLabel = toolbar.querySelector(":scope > span.preview-toolbar-icon");
        const debugMode = toolbar.querySelector("#opts-debug-mode");
        if (debugLabel && debugMode) {
            debugLabel.textContent = "";
            debugLabel.setAttribute("aria-hidden", "true");
            move(debugLabel);
            debugMode.before(debugLabel);
        }
        const fpsUnit = toolbar.querySelector(".item:has(> #input-set-fps) > span");
        if (fpsUnit) {
            fpsUnit.textContent = "FPS";
        }
        const controls = document.createElement("div");
        controls.id = "preview-phone-controls";
        controls.className = "item";
        controls.innerHTML = `
            <select aria-label="预览模式">
                <option value="${WebDefine.Mode.NORMAL}">普通模式</option>
                <option value="${WebDefine.Mode.PHONE}">手机模式</option>
            </select>
            <label title="安全区"><input type="checkbox" aria-label="安全区" disabled></label>
            <span class="custom-size" hidden>
                <label>宽 <input type="number" min="${WebDefine.MIN_SIZE}" max="${WebDefine.MAX_SIZE}" value="${WebDefine.DEFAULT_WIDTH}" aria-label="自定义宽度"></label>
                <label>高 <input type="number" min="${WebDefine.MIN_SIZE}" max="${WebDefine.MAX_SIZE}" value="${WebDefine.DEFAULT_HEIGHT}" aria-label="自定义高度"></label>
            </span>
        `;
        const safeLabel = element(controls, "label");
        safeLabel.classList.add("preview-toolbar-icon");
        safeLabel.style.setProperty("--preview-toolbar-icon", iconUrl(`<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3"/><rect x="8" y="8" width="8" height="8" rx="1"/>`));
        const tools = document.createElement("div");
        tools.id = "preview-phone-tools";
        tools.append(controls);
        toolbar.append(tools);
        undo.push(() => tools.remove());
        const narrowTools = document.createElement("button");
        narrowTools.type = "button";
        narrowTools.id = "preview-narrow-tools";
        narrowTools.className = "preview-toolbar-icon";
        narrowTools.title = "调试工具";
        narrowTools.setAttribute("aria-label", "调试工具");
        narrowTools.style.setProperty("--preview-toolbar-icon", iconUrl(`<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="black"/><circle cx="16" cy="12" r="2" fill="black"/><circle cx="10" cy="18" r="2" fill="black"/>`));
        narrowTools.setAttribute("aria-expanded", "false");
        /**
         * 切换窄屏调试工具
         */
        function toggleTools() {
            const expanded = toolbar.classList.toggle("preview-tools-open");
            narrowTools.setAttribute("aria-expanded", String(expanded));
        }
        narrowTools.addEventListener("click", toggleTools);
        // 2.4 单步按钮的独立容器会在隐藏时继续占位，沿用原按钮及事件
        if (view.id === "opts-device") {
            const pause = toolbar.querySelector(".item > #btn-pause");
            const step = toolbar.querySelector(".item > #btn-step:only-child");
            const holder = step?.parentElement;
            if (pause && step && holder) {
                move(holder);
                move(step);
                pause.after(step);
                holder.remove();
            }
        }
        const debugItems = toolbar.querySelectorAll(":scope > .item:has(> :is(#opts-debug-mode, #btn-show-fps, #input-set-fps, #btn-pause, #btn-step))");
        if (debugItems.length) {
            const debugGroup = document.createElement("div");
            debugGroup.className = "preview-debug-group";
            debugItems[0].before(debugGroup);
            debugItems.forEach(move);
            undo.push(() => debugGroup.remove());
            debugGroup.append(...debugItems);
        }
        toolbar.append(narrowTools);
        undo.push(() => narrowTools.remove());
        undo.push(() => narrowTools.removeEventListener("click", toggleTools));
        const mode = element(controls, "select");
        const model = document.createElement("select");
        model.id = "preview-phone-model";
        model.setAttribute("aria-label", "手机型号");
        model.hidden = true;
        const safe = element(controls, "input");
        const customSize = element(controls, ".custom-size");
        const [customWidth, customHeight] = customSize.querySelectorAll("input");
        const groups = new Map();
        for (const [id, device] of Object.entries(DeviceDefine.MODELS)) {
            let group = groups.get(device.group);
            if (!group) {
                group = document.createElement("optgroup");
                group.label = device.group;
                groups.set(device.group, group);
                model.append(group);
            }
            group.append(new Option(device.name, id));
        }
        model.add(new Option("自定义尺寸 · 通用边框", WebDefine.CUSTOM_MODEL));
        try {
            const saved = JSON.parse(localStorage.getItem(WebDefine.STORAGE_KEY) || "null");
            if (saved && typeof saved === "object") {
                if ("mode" in saved && saved.mode === WebDefine.Mode.PHONE) {
                    mode.value = WebDefine.Mode.PHONE;
                }
                if ("model" in saved
                    && typeof saved.model === "string"
                    && (saved.model === WebDefine.CUSTOM_MODEL
                        || Object.hasOwn(DeviceDefine.MODELS, saved.model))) {
                    model.value = saved.model;
                }
                safe.checked = "safe" in saved && saved.safe === true;
                if ("width" in saved && typeof saved.width === "number") {
                    customWidth.value = String(saved.width);
                }
                if ("height" in saved && typeof saved.height === "number") {
                    customHeight.value = String(saved.height);
                }
            }
        }
        catch {
            // 浏览器限制存储时仍允许预览
        }
        if (!model.value) {
            model.value = WebDefine.DEFAULT_MODEL;
        }
        if (!customWidth.value || !customWidth.validity.valid) {
            customWidth.value = String(WebDefine.DEFAULT_WIDTH);
        }
        if (!customHeight.value || !customHeight.validity.valid) {
            customHeight.value = String(WebDefine.DEFAULT_HEIGHT);
        }
        view.after(model);
        undo.push(() => model.remove());
        const shell = document.createElement("div");
        shell.id = "preview-phone-shell";
        shell.hidden = true;
        shell.setAttribute("aria-hidden", "true");
        shell.innerHTML =
            `<div class="glass-detail" hidden></div><div class="cutout"></div><div class="gesture"></div><div class="safe"></div>`;
        game.append(shell);
        undo.push(() => shell.remove());
        const body = document.createElement("div");
        body.id = "preview-phone-body";
        body.hidden = true;
        body.setAttribute("aria-hidden", "true");
        game.prepend(body);
        undo.push(() => body.remove());
        const rotate = document.getElementById("btn-rotate");
        const deviceGroup = document.createElement("div");
        deviceGroup.className = "preview-device-group";
        undo.push(() => deviceGroup.remove());
        move(deviceItem);
        deviceItem.before(deviceGroup);
        deviceGroup.append(deviceItem);
        if (rotate?.parentElement?.parentElement === toolbar) {
            move(rotate.parentElement);
            deviceGroup.append(rotate.parentElement);
        }
        const cutout = element(shell, ".cutout");
        const glassDetail = element(shell, ".glass-detail");
        const gesture = element(shell, ".gesture");
        const safeRect = element(shell, ".safe");
        return {
            mode: mode,
            model: model,
            safe: safe,
            safeLabel: safeLabel,
            controls: controls,
            customSize: customSize,
            customWidth: customWidth,
            customHeight: customHeight,
            body: body,
            shell: shell,
            rotate: rotate,
            cutout: cutout,
            glassDetail: glassDetail,
            gesture: gesture,
            safeRect: safeRect,
        };
    }
    /**
     * 在原生脚本就绪前显示 Creator 已选中的设备和调试级别
     * @param {HTMLElement} toolbar 原生工具栏
     * @param {HTMLElement} view 原生设备选择
     */
    static restoreLabels(toolbar, view) {
        if (!toolbar.classList.contains("disabled")) {
            return;
        }
        const label = view.querySelector(".label #name");
        if (label && !label.textContent?.trim()) {
            const selected = view.querySelector("li.selected[data-device]")
                ?? view.querySelector(`li[data-device="Default"]`);
            const text = selected?.textContent?.trim();
            if (text) {
                // 原生全屏选项未标尺寸，Creator 初始化时会补上默认分辨率
                const fullscreen = selected?.dataset.device === "FullScreen" && !/\(\d+X\d+\)$/.test(text);
                label.textContent = fullscreen ? text + WebDefine.FULLSCREEN_SIZE : text;
            }
        }
        const debug = toolbar.querySelector("#opts-debug-mode");
        const level = debug?.getAttribute("value");
        if (debug
            && level
            && debug.value !== level
            && Array.from(debug.options).some((option) => option.value === level)) {
            debug.value = level;
        }
    }
}
