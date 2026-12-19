import Capsule from "./Capsule.js";
import { DeviceDefine } from "./DeviceDefine.js";
import Frame from "./Frame.js";
import Toolbar from "./Toolbar.js";
import { WebDefine } from "./WebDefine.js";
/**
 * 单页预览会话
 */
export default class Preview {
    constructor() {
        // 逆序撤回已挂载的控件、观察器和帧任务
        this._undo = [];
    }
    /**
     * 初始化原生预览工具栏
     */
    start() {
        const toolbar = document.querySelector(".toolbar");
        const game = document.getElementById("GameDiv");
        const wrap = game?.parentElement;
        const view = toolbar?.querySelector(":scope > .item > :is(#view-select.view-select-container, select#opts-device)");
        if (!toolbar
            || !view
            || !game
            || !wrap
            || document.getElementById("preview-phone-controls")) {
            return;
        }
        try {
            this.mount(toolbar, game, wrap, view);
        }
        catch (error) {
            this.stop();
            console.warn("[preview-phone] 初始化失败", error);
        }
    }
    /**
     * 停止当前会话
     */
    stop() {
        for (const release of this._undo.splice(0).reverse()) {
            release();
        }
    }
    /**
     * 监听设备选择和画布变化
     * @param {HTMLElement} toolbar 工具栏
     * @param {HTMLElement} game 游戏视口
     * @param {HTMLElement} wrap 预览区域
     * @param {HTMLElement} view 原生尺寸选择
     */
    mount(toolbar, game, wrap, view) {
        const legacy = view.id === "opts-device";
        const undo = this._undo;
        const { mode, model, safe, safeLabel, controls, customSize, customWidth, customHeight, body, shell, rotate, cutout, glassDetail, gesture, safeRect, } = Toolbar.mount(toolbar, game, view, undo);
        // 普通模式沿用原生选择，预置首绘尺寸直至 Creator 写入内联宽高
        if (!legacy && mode.value === WebDefine.Mode.NORMAL && !game.hasAttribute("style")) {
            const value = view.getAttribute("value") || "Default";
            const selected = [...view.querySelectorAll("li[data-device]")]
                .find((item) => item.dataset.device === value);
            const size = selected?.textContent?.match(/\((\d+)X(\d+)\)\s*$/i);
            // 跨版本保存的设备名可能已失效，沿用 Creator 的默认尺寸
            const fallback = !selected && Boolean(view.querySelector('li[data-device="Default"]'));
            if (size || fallback) {
                const nativeWidth = size ? Number(size[1]) : 960;
                const nativeHeight = size ? Number(size[2]) : 640;
                const landscape = Boolean(rotate?.classList.contains("checked"));
                const width = landscape ? nativeHeight : nativeWidth;
                const height = landscape ? nativeWidth : nativeHeight;
                wrap.style.setProperty("--preview-phone-native-width", width + "px");
                wrap.style.setProperty("--preview-phone-native-height", height + "px");
                wrap.classList.add("preview-phone-native-starting");
                const release = () => {
                    wrap.classList.remove("preview-phone-native-starting");
                    wrap.style.removeProperty("--preview-phone-native-width");
                    wrap.style.removeProperty("--preview-phone-native-height");
                };
                const nativeObserver = new MutationObserver(() => {
                    if (game.style.width && game.style.height) {
                        nativeObserver.disconnect();
                        release();
                    }
                });
                nativeObserver.observe(game, { attributes: true, attributeFilter: ["style"] });
                undo.push(() => {
                    nativeObserver.disconnect();
                    release();
                });
            }
        }
        const devices = DeviceDefine.MODELS;
        let customDimensions = { width: customWidth.valueAsNumber, height: customHeight.valueAsNumber };
        const controller = new AbortController();
        const signal = controller.signal;
        const options = { signal: signal };
        const capsule = new Capsule(controls, shell, signal, queueUpdate);
        // 下拉框使用实际触发器的位置，避免浏览器丢失 CSS 锚点
        const menuTriggers = toolbar.querySelectorAll("#view-select, select:not([data-preview-accessory] select)");
        const menuMeasure = document.createElement("canvas").getContext("2d");
        /**
         * 按当前窗口计算各下拉菜单的可见区域
         */
        function positionMenus() {
            const width = document.documentElement.clientWidth;
            const height = document.documentElement.clientHeight;
            for (const trigger of menuTriggers) {
                const rect = trigger.getBoundingClientRect();
                if (!rect.width || !rect.height) {
                    continue;
                }
                const style = getComputedStyle(trigger);
                let preferredWidth = parseFloat(style.getPropertyValue("--menu-width"));
                if (menuMeasure) {
                    menuMeasure.font = WebDefine.MENU_ITEM_FONT;
                    for (const item of trigger.querySelectorAll("li[data-device], option, optgroup")) {
                        const label = item instanceof HTMLOptionElement || item instanceof HTMLOptGroupElement
                            ? item.label
                            : item.textContent?.trim().replace(/\s+/g, " ") ?? "";
                        const labelWidth = Math.ceil(menuMeasure.measureText(label).width);
                        preferredWidth = Math.max(preferredWidth, labelWidth + WebDefine.MENU_LABEL_SPACE);
                    }
                }
                const menuWidth = Math.min(preferredWidth, Math.max(1, width - 16));
                const center = rect.left + (rect.width - menuWidth) / 2;
                let aligned = center;
                if (center < 8) {
                    aligned = rect.left;
                }
                else if (center + menuWidth > width - 8) {
                    aligned = rect.right - menuWidth;
                }
                const left = Math.max(8, Math.min(aligned, width - menuWidth - 8));
                const below = height - rect.bottom - 13;
                const above = rect.top - 13;
                const preferredHeight = Math.min(380, height * 0.55);
                const openAbove = below < preferredHeight && above > below;
                const available = Math.max(1, openAbove ? above : below);
                trigger.style.setProperty("--menu-fit-width", menuWidth + "px");
                trigger.style.setProperty("--menu-left", left + "px");
                trigger.style.setProperty("--menu-top", openAbove ? "auto" : rect.bottom + 5 + "px");
                trigger.style.setProperty("--menu-bottom", openAbove ? height - rect.top + 5 + "px" : "auto");
                trigger.style.setProperty("--menu-height", Math.min(preferredHeight, available) + "px");
            }
        }
        toolbar.addEventListener("pointerdown", positionMenus, { signal: signal, capture: true });
        toolbar.addEventListener("keydown", positionMenus, { signal: signal, capture: true });
        toolbar.addEventListener("focusin", positionMenus, options);
        window.addEventListener("resize", positionMenus, options);
        const menuObserver = new ResizeObserver(positionMenus);
        menuObserver.observe(toolbar);
        undo.push(() => {
            menuObserver.disconnect();
            for (const trigger of menuTriggers) {
                for (const property of ["--menu-fit-width", "--menu-left", "--menu-top", "--menu-bottom", "--menu-height"]) {
                    trigger.style.removeProperty(property);
                }
            }
        });
        let animation = 0;
        let retries = WebDefine.LAYOUT_RETRIES;
        let selectionDirty = false;
        let startupTimer = 0;
        const deadline = performance.now() + WebDefine.STARTUP_TIMEOUT_MS;
        let cancelFrame;
        /**
         * 登记观察器的释放操作
         * @param {T} observer 观察器
         * @returns {T} 已登记的观察器
         */
        function observe(observer) {
            undo.push(() => observer.disconnect());
            return observer;
        }
        let starting = false;
        let applied = false;
        let pending = false;
        let fittedWidth = 0;
        let fittedHeight = 0;
        let alignedWidth = 0;
        let alignedHeight = 0;
        let observedView;
        let safeGeometry = "";
        const canvas = document.querySelector("#GameCanvas");
        /**
         * 同步画布与渲染窗口
         * @param {PreviewEngine | undefined} engine 预览引擎
         */
        function synchronizeRenderWindow(engine) {
            const root = engine?.director?.root;
            const target = root?.mainWindow;
            if (!engine?.game?.inited
                || !root
                || !target?.swapchain
                || !canvas?.width
                || !canvas.height) {
                return;
            }
            // 原生选择器可能先改画布，再同步渲染窗口
            if (Math.abs(target.width - canvas.width) >= 1 || Math.abs(target.height - canvas.height) >= 1) {
                root.resize(canvas.width, canvas.height);
            }
        }
        /**
         * 重新对齐一次性 Widget，使已运行的场景适配新机型
         * @param {PreviewEngine | undefined} engine 预览引擎
         */
        function alignOnceWidgets(engine) {
            const widgetType = engine?.Widget;
            const scene = engine?.director?.getScene?.();
            if (!widgetType || !scene || !widgetType.AlignMode) {
                return;
            }
            for (const widget of scene.getComponentsInChildren(widgetType)) {
                if (!widget.enabledInHierarchy || widget.alignMode !== widgetType.AlignMode.ONCE) {
                    continue;
                }
                // Creator 3.x 会跳过已完成一次对齐的组件，重新允许本次对齐
                if (widget._hadAlignOnce === true) {
                    widget._hadAlignOnce = false;
                }
                widget.updateAlignment();
            }
        }
        /**
         * 仅在引擎的实际可见尺寸变化时重新对齐
         * @param {PreviewEngine | undefined} engine 预览引擎
         */
        function alignChangedViewport(engine) {
            const visible = engine?.view?.getVisibleSize();
            if (!visible || (visible.width === alignedWidth && visible.height === alignedHeight)) {
                return;
            }
            alignedWidth = visible.width;
            alignedHeight = visible.height;
            alignOnceWidgets(engine);
        }
        /**
         * 原生预览可能在机身调整后再次计算设计分辨率
         */
        function onResolutionChanged() {
            const visible = observedView?.getVisibleSize();
            if (visible && (visible.width !== alignedWidth || visible.height !== alignedHeight)) {
                queueUpdate();
            }
        }
        /**
         * 在同步调整画布前通知遮挡区域
         * @param {number} width 显示宽度
         * @param {number} height 显示高度
         * @param {number} radius 圆角半径
         */
        function notifyViewport(width, height, radius) {
            game.dispatchEvent(new CustomEvent(WebDefine.VIEWPORT_EVENT, {
                detail: {
                    width: width,
                    height: height,
                    radius: radius,
                },
            }));
        }
        /**
         * 交还原生视口的尺寸控制权
         */
        function releaseStartupSize() {
            starting = false;
            game.classList.remove("preview-phone-starting");
            game.style.removeProperty("--preview-phone-width");
            game.style.removeProperty("--preview-phone-height");
        }
        /**
         * 撤销手机视口并恢复原生设备选择
         */
        function restore() {
            releaseStartupSize();
            game.classList.remove("preview-phone-active", "preview-phone-legacy");
            const fullscreen = Boolean(document.fullscreenElement);
            safeGeometry = "";
            game.style.removeProperty("--preview-phone-radius");
            game.style.removeProperty("--preview-phone-scale");
            game.style.removeProperty("--preview-phone-center-x");
            game.style.removeProperty("--preview-phone-center-y");
            delete game.dataset.previewPhoneShape;
            delete game.dataset.previewPhoneLandscape;
            if (legacy) {
                // 2.4 的原生宽高保存在内联样式，撤回样式后直接恢复，不触发设备选择或写入 Cookie
                if (canvas
                    && game.clientWidth
                    && game.clientHeight) {
                    window.cc?.view?.setCanvasSize(game.clientWidth, game.clientHeight);
                }
            }
            else if (!fullscreen) {
                // 原生选择器按实际布局重设画布，避免窄窗口挤压设备高度
                const shrink = game.style.flexShrink;
                game.style.flexShrink = "0";
                try {
                    const selected = view.getAttribute("value");
                    [...view.querySelectorAll("li[data-device]")]
                        .find((item) => item.dataset.device === selected)
                        ?.click();
                }
                finally {
                    game.style.flexShrink = shrink;
                }
            }
            notifyViewport(game.clientWidth, game.clientHeight, parseFloat(getComputedStyle(game).borderTopRightRadius) || 0);
            game.dispatchEvent(new Event(WebDefine.SAFE_AREA_EVENT));
            alignChangedViewport(window.cc);
        }
        /**
         * 提交本次变更，失败时释放会话
         */
        function update() {
            try {
                saveSelection();
                apply();
            }
            catch (error) {
                abort();
                console.warn("[preview-phone] 应用视口失败", error);
            }
        }
        const abort = this.stop.bind(this);
        /**
         * 按当前机型和可用空间计算布局
         */
        function apply() {
            if (signal.aborted) {
                return;
            }
            pending = false;
            const fullscreen = Boolean(document.fullscreenElement);
            const active = mode.value === WebDefine.Mode.PHONE && !fullscreen;
            const landscape = Boolean(rotate?.classList.contains("checked"));
            const custom = active && model.value === WebDefine.CUSTOM_MODEL;
            const engine = window.cc;
            clearTimeout(startupTimer);
            const ready = legacy
                ? canvas?.parentElement?.id === "Cocos2dGameContainer" && engine?.view?.setCanvasSize
                : engine?.game?.inited && engine.screen;
            if (ready && observedView !== engine?.view) {
                observedView?.off("design-resolution-changed", onResolutionChanged);
                observedView = engine?.view;
                observedView?.on("design-resolution-changed", onResolutionChanged);
            }
            const waiting = active
                && !ready
                && performance.now() < deadline;
            if (waiting) {
                startupTimer = window.setTimeout(queueUpdate, WebDefine.STARTUP_INTERVAL_MS);
            }
            const handover = starting && !waiting;
            if (handover) {
                releaseStartupSize();
            }
            const previousWidth = game.clientWidth;
            const previousHeight = game.clientHeight;
            // 同模式切换时避免重写工具栏属性，让下方尺寸读取复用当前布局
            if (!applied || !active) {
                toolbar.classList.toggle("preview-phone-model-active", active);
                model.hidden = !active;
                model.disabled = !active;
                safeLabel.hidden = !active;
                game.classList.toggle("preview-phone-active", active);
                game.classList.toggle("preview-phone-legacy", legacy && active);
            }
            if (customSize.hidden !== !custom) {
                customSize.hidden = !custom;
            }
            const disableSafe = !active
                || custom
                || !devices[model.value]?.portrait;
            if (safe.disabled !== disableSafe) {
                safe.disabled = disableSafe;
            }
            if (!active) {
                capsule.render("", false, 0, 0, 0);
                shell.hidden = true;
                body.hidden = true;
                if (applied) {
                    restore();
                }
                applied = false;
                synchronizeRenderWindow(engine);
                if (ready) {
                    alignChangedViewport(engine);
                }
                return;
            }
            applied = true;
            const device = custom
                ? {
                    name: "自定义尺寸",
                    group: DeviceDefine.Group.GENERIC,
                    shape: DeviceDefine.Shape.GENERIC,
                    radius: 16,
                    ...customDimensions,
                }
                : devices[model.value];
            const width = landscape ? device.height : device.width;
            const height = landscape ? device.width : device.height;
            const frame = Frame.resolve(model.value, device);
            capsule.render(model.value, landscape, width, height, frame.sr);
            const frameWidth = landscape ? frame.bh : frame.bw;
            const frameHeight = landscape ? frame.bw : frame.bh;
            const scale = Math.min(1, Math.max(WebDefine.MIN_SCALE, (wrap.clientWidth - WebDefine.FRAME_MARGIN) / frameWidth), Math.max(WebDefine.MIN_SCALE, (wrap.clientHeight - WebDefine.FRAME_MARGIN) / frameHeight));
            const frameModel = custom ? `${WebDefine.CUSTOM_MODEL}:${device.width}x${device.height}` : model.value;
            game.dataset.previewPhoneShape = device.shape;
            game.toggleAttribute("data-preview-phone-landscape", landscape);
            shell.toggleAttribute("data-preview-phone-ios", device.group === DeviceDefine.Group.IPHONE || device.name.startsWith("iPad"));
            if (body.dataset.model !== frameModel) {
                body.innerHTML = Frame.html(frame);
                body.dataset.model = frameModel;
            }
            const screenX = landscape ? frame.sy : frame.sx;
            const screenY = landscape ? frame.bw - frame.sx - device.width : frame.sy;
            Object.assign(body.style, {
                width: frame.bw + "px",
                height: frame.bh + "px",
                left: -screenX * scale + "px",
                top: -screenY * scale + "px",
                transform: `scale(${scale})` + (landscape ? ` translateY(${frame.bw}px) rotate(-90deg)` : ""),
            });
            body.style.setProperty("--fsh", (landscape ? "-20px 0" : "0 20px") + " 60px rgba(0,0,0,.55)");
            game.style.setProperty("--preview-phone-scale", String(scale));
            game.style.setProperty("--preview-phone-radius", frame.sr + "px");
            shell.style.width = width + "px";
            shell.style.height = height + "px";
            const displayWidth = Math.max(1, Math.round(width * scale));
            const displayHeight = Math.max(1, Math.round(height * scale));
            // 原生预览会在引擎启动中途写入默认尺寸，先让机身和视口使用同一组布局
            if (waiting || legacy) {
                starting = waiting;
                game.style.setProperty("--preview-phone-width", displayWidth + "px");
                game.style.setProperty("--preview-phone-height", displayHeight + "px");
                game.classList.toggle("preview-phone-starting", waiting);
            }
            fittedWidth = displayWidth;
            fittedHeight = displayHeight;
            const centerX = (screenX - frameWidth / 2) * scale + displayWidth / 2;
            const centerY = (screenY - frameHeight / 2) * scale + displayHeight / 2;
            game.style.setProperty("--preview-phone-center-x", centerX + "px");
            game.style.setProperty("--preview-phone-center-y", centerY + "px");
            // windowSize 同步派发 resize，监听者需要读到新机型的安全区
            const insets = device[landscape ? "landscape" : "portrait"];
            safeRect.hidden = !safe.checked || !insets;
            safeRect.style.inset = insets?.map((value) => value + "px").join(" ") || "";
            let opening = device.cutout;
            if (frame?.iosOpening) {
                const [width, height, top] = frame.iosOpening;
                opening = [width, height, top, 0];
            }
            else if (frame?.hole) {
                const [x, y, diameter] = frame.hole;
                opening = [diameter, diameter, y - diameter / 2, x - device.width / 2];
            }
            else if (frame?.u) {
                opening = [...frame.u, 0, 0];
            }
            cutout.hidden = !opening;
            cutout.style.clipPath = "";
            cutout.style.borderRadius = "";
            cutout.style.background = "";
            if (opening) {
                const properties = ["--cutout-width", "--cutout-height", "--cutout-top", "--cutout-offset"];
                opening.forEach((value, index) => cutout.style.setProperty(properties[index], value + "px"));
                if (device.shape === DeviceDefine.Shape.DROP || device.shape === DeviceDefine.Shape.NOTCH) {
                    const radius = frame?.iosOpening?.[3] ?? 22;
                    const flare = frame?.iosOpening?.[4] ?? 5;
                    cutout.style.clipPath = Frame.cutPath(device.shape, opening[0], opening[1], radius, flare);
                    cutout.style.borderRadius = "0";
                    if (device.shape === DeviceDefine.Shape.DROP) {
                        cutout.style.background = `radial-gradient(circle at ${opening[0] / 2}px 9px,#1c2235 2.4px,#0b0d14 2.6px 6px,#000 6.3px)`;
                    }
                }
                else if (frame?.iosOpening) {
                    cutout.style.borderRadius = frame.iosOpening[3] + "px";
                }
            }
            glassDetail.hidden = !(frame?.crease || frame?.curve);
            const glassDirection = landscape ? "0deg" : "90deg";
            if (frame?.crease) {
                const centre = frame.crease;
                glassDetail.style.background = `linear-gradient(${glassDirection}, transparent ${centre - 8}px,
                #ffffff0d ${centre - 1.6}px, #00000017 ${centre + 0.8}px, transparent ${centre + 8}px)`;
            }
            else if (frame?.curve) {
                glassDetail.style.background = `linear-gradient(${glassDirection},#ffffff29,transparent 3%,transparent 97%,#ffffff29)`;
            }
            gesture.hidden = device.shape === DeviceDefine.Shape.CLASSIC || device.shape === DeviceDefine.Shape.GENERIC;
            const radius = Math.min(frame.sr * scale, displayWidth / 2, displayHeight / 2);
            const geometry = [width, height, radius, ...(insets || [])].join(":");
            if (legacy
                && !waiting
                && engine?.view
                && canvas) {
                const frameSize = engine.view.getFrameSize();
                const resized = frameSize.width !== displayWidth
                    || frameSize.height !== displayHeight
                    || canvas.clientWidth !== displayWidth
                    || canvas.clientHeight !== displayHeight;
                if (resized || geometry !== safeGeometry) {
                    safeGeometry = geometry;
                    notifyViewport(displayWidth, displayHeight, radius);
                    game.dispatchEvent(new Event(WebDefine.SAFE_AREA_EVENT));
                }
                if (resized) {
                    engine.view.setCanvasSize(displayWidth, displayHeight);
                }
            }
            else if (engine?.game?.inited && engine.screen) {
                const safeChanged = safeGeometry !== geometry;
                safeGeometry = geometry;
                const resized = handover
                    || previousWidth !== displayWidth
                    || previousHeight !== displayHeight;
                if (resized || safeChanged) {
                    // 浮层先按目标尺寸定位，避免同步 resize 读取上一台设备的遮挡区域
                    notifyViewport(displayWidth, displayHeight, radius);
                }
                if (resized) {
                    const ratio = engine.screen.devicePixelRatio;
                    engine.screen.windowSize = new engine.Size(displayWidth * ratio, displayHeight * ratio);
                }
                else if (safeChanged) {
                    // 同尺寸机型可能只有安全区发生变化，不重设画布
                    game.dispatchEvent(new Event(WebDefine.SAFE_AREA_EVENT));
                }
            }
            synchronizeRenderWindow(engine);
            if (ready) {
                alignChangedViewport(engine);
            }
            // 视口居中且尺寸正确时同时显示机身和装饰
            const screenRect = game.getBoundingClientRect();
            const wrapRect = wrap.getBoundingClientRect();
            const offsetX = screenRect.left + screenRect.width / 2 - centerX - wrapRect.left - wrapRect.width / 2;
            const offsetY = screenRect.top + screenRect.height / 2 - centerY - wrapRect.top - wrapRect.height / 2;
            const centered = Math.abs(offsetX) <= 1 && Math.abs(offsetY) <= 1;
            const frameReady = centered
                && game.clientWidth === displayWidth
                && game.clientHeight === displayHeight;
            shell.hidden = !frameReady;
            body.hidden = !frameReady;
            if (!frameReady
                && engine?.game?.inited
                && retries > 0) {
                retries--;
                animation = requestAnimationFrame(queueUpdate);
            }
        }
        /**
         * 合并视口改变，Creator 2.4 在当前任务结束前完成对齐
         */
        function queueUpdate() {
            if (pending || signal.aborted) {
                return;
            }
            pending = true;
            // 2.4 的渲染帧先于浏览器 RAF 回调，必须在原生尺寸更新后的微任务完成布局
            if (legacy) {
                queueMicrotask(() => {
                    if (!signal.aborted) {
                        update();
                    }
                });
                return;
            }
            const engine = window.cc;
            const begin = engine?.Director?.EVENT_BEGIN_FRAME;
            if (engine?.game?.inited
                && begin
                && engine.director?.once
                && !engine.game.isPaused?.()) {
                const pause = engine.Game?.EVENT_PAUSE;
                /**
                 * 在游戏帧开始时更新尺寸
                 */
                function onFrame() {
                    cancelFrame?.();
                    update();
                }
                /**
                 * 取消游戏帧并等待浏览器绘制
                 */
                function onPause() {
                    cancelFrame?.();
                    animation = requestAnimationFrame(update);
                }
                cancelFrame = () => {
                    engine.director.off(begin, onFrame);
                    if (pause) {
                        engine.game.off(pause, onPause);
                    }
                    cancelFrame = undefined;
                };
                if (pause) {
                    engine.game.once(pause, onPause);
                }
                engine.director.once(begin, onFrame);
            }
            else {
                animation = requestAnimationFrame(update);
            }
        }
        /**
         * 同一帧仅保存最后的选择，离页前补存
         */
        function saveSelection() {
            if (!selectionDirty) {
                return;
            }
            selectionDirty = false;
            if (customWidth.value
                && customHeight.value
                && customWidth.validity.valid
                && customHeight.validity.valid) {
                customDimensions = { width: customWidth.valueAsNumber, height: customHeight.valueAsNumber };
            }
            try {
                localStorage.setItem(WebDefine.STORAGE_KEY, JSON.stringify({
                    mode: mode.value,
                    model: model.value,
                    safe: safe.checked,
                    ...customDimensions,
                }));
            }
            catch {
                // 禁用存储时仍保留当前页选择
            }
        }
        /**
         * 合并同一帧内的选择和尺寸输入
         */
        function changeSelection() {
            selectionDirty = true;
            retries = WebDefine.LAYOUT_RETRIES;
            queueUpdate();
        }
        controls.addEventListener("change", changeSelection, options);
        customSize.addEventListener("input", changeSelection, options);
        model.addEventListener("change", changeSelection, options);
        window.addEventListener("resize", queueUpdate, options);
        window.addEventListener("orientationchange", queueUpdate, options);
        document.addEventListener("fullscreenchange", queueUpdate, options);
        /**
         * 隐藏尺寸过期的外框并重新适配
         */
        function invalidateFrame() {
            if (applied
                && game.clientWidth === fittedWidth
                && game.clientHeight === fittedHeight
                && game.hasAttribute("data-preview-phone-landscape") === Boolean(rotate?.classList.contains("checked"))
                && !shell.hidden) {
                return;
            }
            if (applied) {
                shell.hidden = true;
                body.hidden = true;
            }
            retries = WebDefine.LAYOUT_RETRIES;
            queueUpdate();
        }
        observe(new ResizeObserver(queueUpdate)).observe(wrap);
        observe(new ResizeObserver(invalidateFrame)).observe(game);
        /**
         * 画布尺寸变化后校准渲染窗口
         */
        function onCanvasResize() {
            synchronizeRenderWindow(window.cc);
            if (!applied
                || starting
                || legacy
                || shell.hidden) {
                queueUpdate();
            }
        }
        if (canvas) {
            observe(new MutationObserver(onCanvasResize)).observe(canvas, {
                attributes: true,
                attributeFilter: ["width", "height"],
            });
        }
        if (rotate) {
            observe(new MutationObserver(invalidateFrame)).observe(rotate, {
                attributes: true,
                attributeFilter: ["class"],
            });
        }
        let nativeWidth = game.style.width;
        let nativeHeight = game.style.height;
        /**
         * 只在原生宽高变化时重新适配，忽略插件自身的样式更新
         */
        function onNativeResize() {
            if (game.style.width !== nativeWidth || game.style.height !== nativeHeight) {
                nativeWidth = game.style.width;
                nativeHeight = game.style.height;
                invalidateFrame();
            }
        }
        observe(new MutationObserver(onNativeResize)).observe(game, {
            attributes: true,
            attributeFilter: ["style"],
        });
        observe(new MutationObserver(queueUpdate)).observe(view, {
            attributes: true,
            attributeFilter: ["value"],
        });
        /**
         * 保存待写入的设置并撤销当前预览会话
         */
        function releaseSession() {
            saveSelection();
            controller.abort();
            clearTimeout(startupTimer);
            cancelAnimationFrame(animation);
            cancelFrame?.();
            observedView?.off("design-resolution-changed", onResolutionChanged);
            if (applied) {
                toolbar.classList.remove("preview-phone-model-active");
                mode.value = WebDefine.Mode.NORMAL;
                restore();
            }
        }
        undo.push(releaseSession);
        update();
    }
}
// 页面共享的预览会话
const preview = new Preview();
export { preview };
