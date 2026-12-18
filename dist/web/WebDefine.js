// 浏览器预览资源
export var WebDefine;
(function (WebDefine) {
    // 引擎启动等待上限，单位为毫秒
    WebDefine.STARTUP_TIMEOUT_MS = 30000;
    // 引擎未就绪时的检查间隔，单位为毫秒
    WebDefine.STARTUP_INTERVAL_MS = 100;
    // 机身未居中时允许的追加布局次数
    WebDefine.LAYOUT_RETRIES = 3;
    // 视口两端合计预留的像素
    WebDefine.FRAME_MARGIN = 24;
    // 狭窄窗口下的最小缩放比例
    WebDefine.MIN_SCALE = 0.05;
    // 自定义尺寸下限，单位为逻辑像素
    WebDefine.MIN_SIZE = 160;
    // 自定义尺寸上限，单位为逻辑像素
    WebDefine.MAX_SIZE = 4096;
    // 自定义初始宽度，单位为逻辑像素
    WebDefine.DEFAULT_WIDTH = 390;
    // 自定义初始高度，单位为逻辑像素
    WebDefine.DEFAULT_HEIGHT = 844;
    // 原生全屏选项缺少宽高时的默认显示
    WebDefine.FULLSCREEN_SIZE = " (960X640)";
    // 自定义机型标识
    WebDefine.CUSTOM_MODEL = "custom";
    // 缺少已保存机型时的默认选择
    WebDefine.DEFAULT_MODEL = "notch";
    // 视口变化的 DOM 事件
    WebDefine.VIEWPORT_EVENT = "preview-viewport-geometry";
    // 安全区变化的 DOM 事件
    WebDefine.SAFE_AREA_EVENT = "preview-phone-safe-area-change";
    // 本机选择记录
    WebDefine.STORAGE_KEY = "preview-phone:settings";
    // 持久化预览模式
    let Mode;
    (function (Mode) {
        // 原生预览
        Mode["NORMAL"] = "";
        // 手机预览
        Mode["PHONE"] = "phone";
    })(Mode = WebDefine.Mode || (WebDefine.Mode = {}));
    // 限定在预览工具栏和机身上的样式
    WebDefine.STYLE = `
        .toolbar.preview-phone-toolbar:not(.hide) {
            box-sizing:border-box; flex:none; flex-wrap:wrap; align-items:center; align-content:center; gap:8px 10px;
            height:auto; min-height:52px; padding:7px 58px 7px 12px;
            border-bottom:1px solid oklab(0.97807 -0.006599 -0.028239 / .10);
            background:oklch(0.2326 0.014 253.1);
            color:oklch(0.97807 0.029 256.847); font:400 12px/18px system-ui,sans-serif;
        }
        .preview-phone-toolbar > .item { margin:0; padding:0; min-width:0; }
        .preview-phone-toolbar :is(button, select, input[type=number]),
        .preview-phone-toolbar #view-select .view-select {
            box-sizing:border-box; min-height:32px; padding:0 9px; border:1px solid transparent;
            border-radius:8px; background:#262d35; color:inherit; font:inherit; color-scheme:dark; box-shadow:none;
        }
        .preview-phone-toolbar :is(button, select):enabled { cursor:pointer; }
        .preview-phone-toolbar :is(button, select):enabled:hover,
        .preview-phone-toolbar :is(#view-select .view-select, #preview-phone-model, #opts-debug-mode, #preview-phone-controls > select):hover {
            background-color:#414d5d;
        }
        .preview-phone-toolbar {
            --preview-chevron:var(--preview-ui-chevron,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='m2.5 4.5 3.5 3 3.5-3' fill='none' stroke='%23b1bfce' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"));
            --preview-accent:oklch(58% .233 277.117);
            --preview-accent-text:oklch(96% .018 272.314);
            --preview-group:oklab(0.97807 -0.006599 -0.028239 / .07);
        }
        .preview-phone-toolbar button.checked:not(#btn-rotate) {
            color:var(--preview-accent-text); background:var(--preview-accent); box-shadow:none;
        }
        .preview-phone-toolbar :is(button, select, input, #view-select):focus-visible {
            outline:2px solid #b6caff; outline-offset:2px;
        }
        .preview-phone-toolbar :is(button, select, input):disabled { opacity:.55; }
        .preview-phone-toolbar input[type=checkbox] { width:16px; height:16px; margin:0; accent-color:#7468ed; }
        .preview-phone-toolbar .preview-device-group {
            display:flex; align-items:center; min-width:0; max-width:100%;
        }
        .preview-phone-toolbar .preview-device-group > .item:has(> :is(#view-select, #opts-device)) {
            display:flex; align-items:center; padding:2px;
            min-width:0; box-sizing:border-box; margin:0;
            border-radius:10px 0 0 10px;
            background:var(--preview-group);
        }
        .preview-phone-toolbar .preview-device-group > .item:has(> #btn-rotate) {
            display:flex; align-items:center; flex:none; margin:0; padding:2px;
            border-radius:0 10px 10px 0;
            background:var(--preview-group);
        }
        .preview-phone-toolbar #view-select,
        .preview-phone-toolbar #preview-phone-model {
            box-sizing:border-box; width:max-content; max-width:300px; height:32px; min-height:32px;
            padding:0; border:0; border-radius:8px; background:transparent;
            color:inherit; font:inherit; line-height:18px; box-shadow:none;
        }
        .preview-phone-toolbar select#preview-phone-model,
        .preview-phone-toolbar select:not([data-preview-accessory] select) {
            appearance:none; height:32px; padding:0 30px 0 var(--preview-select-start, 10px);
            background-image:var(--preview-chevron);
            background-position:right 10px center; background-size:12px; background-repeat:no-repeat;
        }
        .preview-phone-toolbar :is(#opts-debug-mode, #preview-phone-model) {
            field-sizing:content; min-width:72px; max-width:300px;
        }
        .preview-phone-toolbar #opts-debug-mode { anchor-name:--preview-debug-trigger; }
        .preview-phone-toolbar :is(#opts-device, #preview-phone-model) { anchor-name:--preview-model-trigger; }
        .preview-phone-toolbar #preview-phone-controls > select { anchor-name:--preview-mode-trigger; }
        .preview-phone-toolbar #opts-debug-mode::picker(select) { position-anchor:--preview-debug-trigger; }
        .preview-phone-toolbar :is(#opts-device, #preview-phone-model)::picker(select) { position-anchor:--preview-model-trigger; }
        .preview-phone-toolbar #preview-phone-controls > select::picker(select) { position-anchor:--preview-mode-trigger; }
        .preview-phone-toolbar #preview-phone-controls > select { field-sizing:content; }
        .preview-phone-toolbar :is(select, #view-select .view-select):focus-visible {
            outline:2px solid #b6caff; outline-offset:-2px;
        }
        .preview-phone-toolbar #view-select .view-select {
            display:flex; align-items:center; gap:8px; width:100%; height:32px;
            padding:0 10px; border:0; line-height:18px;
        }
        .preview-phone-toolbar #view-select .view-select .label { min-width:0; flex:1 1 auto; }
        .preview-phone-toolbar #view-select .view-select .label span {
            display:block; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;
        }
        .preview-phone-toolbar #view-select .arrow-triangle {
            position:static; flex:none; width:12px; height:12px; margin:0;
            border:0; transform:none; background:var(--preview-chevron) center/contain no-repeat;
        }
        .preview-phone-toolbar #view-select .arrow-triangle::after { content:none; }
        .preview-phone-toolbar #btn-rotate {
            display:inline-flex; align-items:center; justify-content:center;
            width:32px; height:32px; padding:0; font-size:0; line-height:0; background:transparent;
        }
        .preview-phone-toolbar #btn-rotate:hover { background-color:#343e4a; }
        .preview-phone-toolbar #btn-rotate::before {
            content:""; width:18px; height:18px; background:currentColor;
            mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect opacity='.4' x='2' y='2' width='7' height='11' rx='1.5'/%3E%3Crect x='11' y='15' width='11' height='7' rx='1.5'/%3E%3Cpath d='M11.5 5.5h3a3 3 0 0 1 3 3V12m-2-2 2 2 2-2'/%3E%3C/svg%3E") center/contain no-repeat;
        }
        .preview-phone-toolbar #btn-rotate.checked::before { transform:scaleX(-1) rotate(90deg); }
        .preview-phone-toolbar #view-select { anchor-name:--preview-native-device-trigger; }
        .preview-phone-toolbar #view-select .options,
        .preview-phone-toolbar select:not([data-preview-accessory] select)::picker(select) {
            box-sizing:border-box; padding:6px; border:1px solid #414b57; border-radius:10px;
            background:#1d242d; color:#eaf1fa; color-scheme:dark; box-shadow:0 8px 24px #0006;
            scrollbar-width:thin; scrollbar-color:#657488 transparent;
            overscroll-behavior:contain; scroll-padding-block:6px;
        }
        .preview-phone-toolbar #view-select .options {
            top:calc(100% + 5px); padding:0; overflow:hidden;
        }
        .preview-phone-toolbar #view-select .options[open] { max-height:none; }
        .preview-phone-toolbar #view-select ul {
            box-sizing:border-box; max-height:min(380px, 55vh); overflow:hidden auto; padding:6px; border:0;
            background:transparent; color:inherit; scrollbar-width:thin; scrollbar-color:#657488 transparent;
        }
        .preview-phone-toolbar select optgroup {
            margin:0; padding:0; color:#a7b7cb; font:600 12px/26px system-ui,sans-serif;
            text-indent:4px;
        }
        .preview-phone-toolbar select optgroup + optgroup {
            margin-top:8px; padding-top:6px; border-top:1px solid #343e4a;
        }
        .preview-phone-toolbar #view-select li,
        .preview-phone-toolbar select option {
            box-sizing:border-box; min-height:32px; margin:0; padding:0 10px; border-radius:6px;
            color:#eaf1fa; font:400 12px/18px system-ui,sans-serif; text-indent:0; cursor:pointer;
        }
        .preview-phone-toolbar #view-select li[data-device] {
            display:flex; align-items:center; gap:8px; padding-block:6px;
            height:auto; white-space:normal; overflow-wrap:anywhere;
        }
        .preview-phone-toolbar #view-select li[data-device].selected::after {
            content:""; flex:none; margin-left:auto; width:5px; height:9px;
            border:solid #c5c6ff; border-width:0 1.5px 1.5px 0; transform:rotate(45deg);
        }
        .preview-phone-toolbar #view-select li[data-device] + li[data-device],
        .preview-phone-toolbar select option + option { margin-top:2px; }
        .preview-phone-toolbar #view-select li.separator {
            width:auto; min-height:1px; height:1px; margin:5px 6px; padding:0; background:#343e4a;
        }
        .preview-phone-toolbar #view-select li[data-device]:hover,
        .preview-phone-toolbar select option:hover { background-color:#343e4a; }
        .preview-phone-toolbar #view-select li.selected,
        .preview-phone-toolbar #view-select li.selected:hover,
        .preview-phone-toolbar select option:checked {
            background:#383b67; color:#f1f0ff;
        }
        .preview-phone-toolbar select option:focus-visible:not(:checked) {
            outline:1px solid #b6caff; outline-offset:-2px;
        }
        @supports selector(select::picker(select)::-webkit-scrollbar) {
            .preview-phone-toolbar #view-select ul,
            .preview-phone-toolbar select:not([data-preview-accessory] select)::picker(select) {
                scrollbar-width:auto; scrollbar-color:auto;
            }
            .preview-phone-toolbar #view-select ul::-webkit-scrollbar,
            .preview-phone-toolbar select::picker(select)::-webkit-scrollbar { width:8px; }
            .preview-phone-toolbar #view-select ul::-webkit-scrollbar-button,
            .preview-phone-toolbar select::picker(select)::-webkit-scrollbar-button { display:none; }
            .preview-phone-toolbar #view-select ul::-webkit-scrollbar-track,
            .preview-phone-toolbar select::picker(select)::-webkit-scrollbar-track { background:transparent; margin-block:8px; }
            .preview-phone-toolbar #view-select ul::-webkit-scrollbar-thumb,
            .preview-phone-toolbar select::picker(select)::-webkit-scrollbar-thumb {
                background:#657488; border:2px solid transparent; background-clip:padding-box; border-radius:8px;
            }
            .preview-phone-toolbar #view-select ul::-webkit-scrollbar-thumb:hover,
            .preview-phone-toolbar select::picker(select)::-webkit-scrollbar-thumb:hover { background-color:#91a1b6; }
        }
        @supports (position-anchor:--preview-native-device-trigger) {
            .preview-phone-toolbar #view-select .options { position-anchor:--preview-native-device-trigger; }
            .preview-phone-toolbar #view-select .options,
            .preview-phone-toolbar select:not([data-preview-accessory] select)::picker(select) {
                --menu-width:246px;
                --menu-center:anchor(center, 0px);
                --menu-half:calc(var(--menu-width) / 2);
                /* 居中会越界时，左侧取 1，右侧取 -1，向内偏移半个宽度差 */
                --menu-snap:calc(max(0, sign(var(--menu-half) + 8px - var(--menu-center)))
                    - max(0, sign(var(--menu-center) + var(--menu-half) + 8px - 100dvw)));
                position:fixed; position-area:none; margin:0; justify-self:start;
                width:min(var(--menu-width), 100dvw - 16px); max-width:calc(100dvw - 16px);
                inset:calc(anchor(bottom, 42px) + 5px) auto auto anchor(left, 8px);
                left:clamp(8px, var(--menu-center) - var(--menu-half)
                    + var(--menu-snap) * (var(--menu-half) - anchor-size(width, 0px) / 2),
                    100dvw - var(--menu-width) - 8px);
                position-try-fallbacks:flip-block;
            }
            .preview-phone-toolbar #view-select .options { --menu-width:284px; }
            .preview-phone-toolbar select#opts-debug-mode::picker(select) { --menu-width:176px; }
            .preview-phone-toolbar select:is(#preview-phone-platform, #preview-phone-controls > select)::picker(select) {
                --menu-width:112px;
            }
        }
        @supports (appearance:base-select) {
            .preview-phone-toolbar select,
            .preview-phone-toolbar select::picker(select) { appearance:base-select; }
            .preview-phone-toolbar select { align-items:center; }
            .preview-phone-toolbar select:not([data-preview-accessory] select)::picker(select) {
                max-height:min(380px, 55vh); overflow:hidden auto;
            }
            .preview-phone-toolbar select option { display:flex; align-items:center; gap:8px; white-space:normal; overflow-wrap:anywhere; }
            .preview-phone-toolbar select option::checkmark { order:1; margin-left:auto; color:#c5c6ff; }
            .preview-phone-toolbar select option:checked:focus-visible { outline:1px solid #8389c6; outline-offset:-1px; }
            .preview-phone-toolbar select:not([data-preview-accessory] select)::picker-icon { content:none; }
            .preview-phone-toolbar select#preview-phone-model,
            .preview-phone-toolbar select:not([data-preview-accessory] select) { appearance:base-select; }

        }
        .preview-phone-toolbar :is(.preview-toolbar-icon, #btn-show-fps) {
            box-sizing:border-box; width:32px; height:32px; min-height:32px; padding:0;
            text-align:center; vertical-align:middle; font-size:0; line-height:0;
            border-radius:6px;
        }
        .preview-phone-toolbar :is(.preview-toolbar-icon, #btn-show-fps)::before {
            content:""; display:inline-block; width:18px; height:18px; vertical-align:middle;
            background:currentColor; mask:var(--preview-toolbar-icon) center/contain no-repeat;
        }
        .preview-phone-toolbar #btn-pause.checked::before {
            mask-image:var(--preview-resume-icon);
        }
        .preview-phone-toolbar .preview-toolbar-icon.item { font-size:0 !important; }
        .preview-phone-toolbar span.preview-toolbar-icon { display:inline-flex; align-items:center; justify-content:center; }
        .preview-phone-toolbar label.preview-toolbar-icon { position:relative; padding:0; }
        .preview-phone-toolbar label.preview-toolbar-icon > input[type=checkbox] {
            position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer;
        }
        .preview-phone-toolbar label.preview-toolbar-icon:has(input:checked) {
            background:var(--preview-accent); color:var(--preview-accent-text);
        }
        .preview-phone-toolbar label.preview-toolbar-icon:has(input:focus-visible) {
            outline:2px solid #b6caff; outline-offset:2px;
        }
        .preview-debug-group { display:contents; }
        .preview-debug-group > .item:has(> :is(#opts-debug-mode, #btn-show-fps, #input-set-fps, #btn-pause)) {
            display:flex; align-items:center; gap:4px; min-width:0; margin:0; padding:2px; border-radius:10px; background:var(--preview-group);
        }
        .preview-debug-group > .item:has(> #opts-debug-mode) { position:relative; }
        .preview-debug-group > .item:has(> #opts-debug-mode) > .preview-toolbar-icon {
            position:absolute; inset-inline-start:9px; top:50%; transform:translateY(-50%);
            width:18px; height:18px; min-height:0; color:#c4cfdd; pointer-events:none;
        }
        .preview-debug-group > .item:has(> #input-set-fps) {
            margin-left:-10px; border-radius:0 10px 10px 0;
        }
        .preview-debug-group > .item:has(> #btn-show-fps) { border-radius:10px 0 0 10px; }
        .preview-phone-toolbar #opts-debug-mode { --preview-select-start:34px; line-height:18px; }
        .preview-debug-group > .item:has(> #input-set-fps) {
            justify-content:center; gap:7px; padding:2px 9px 2px 6px;
        }
        .preview-debug-group > .item:has(> #input-set-fps) > span {
            order:1; margin:0; color:#c4cfdd; font-size:12px !important; line-height:18px; letter-spacing:.02em;
        }
        .preview-debug-group:has(> .item > #btn-pause + #btn-step) > .item:has(> #btn-step:only-child:not(.show)) {
            display:none;
        }
        .preview-phone-toolbar #step-length { display:none !important; }
        .preview-phone-toolbar :is(#input-set-fps, #preview-phone-settings input) {
            appearance:textfield; box-sizing:border-box; width:46px; height:32px; min-height:32px;
            padding:0 4px; border:1px solid #4b5666; border-radius:6px; text-align:center; font:inherit; line-height:18px;
            font-variant-numeric:tabular-nums; background:#1b212a;
        }
        .preview-phone-toolbar :is(#input-set-fps, #preview-phone-settings input):focus-visible {
            border-color:#aabaf2; outline:2px solid #aabaf2; outline-offset:-2px;
        }
        .preview-phone-toolbar :is(#input-set-fps, #preview-phone-settings input)::-webkit-inner-spin-button,
        .preview-phone-toolbar :is(#input-set-fps, #preview-phone-settings input)::-webkit-outer-spin-button {
            appearance:none; margin:0;
        }
        .preview-phone-toolbar :is(#btn-pause, #btn-show-fps:not(.checked)) { background-color:transparent; }
        .preview-phone-toolbar #preview-phone-tools {
            display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; min-width:0; max-width:100%;
        }
        #preview-phone-tools > :is(#preview-phone-controls, #preview-phone-capsule-controls) {
            display:inline-flex; flex-wrap:wrap; max-width:100%; box-sizing:border-box; margin:0; align-items:center; gap:5px; padding:2px;
            border-radius:10px; background:var(--preview-group);
        }
        .preview-phone-toolbar :is(#view-select .view-select, #preview-phone-model, #opts-debug-mode, #preview-phone-controls > select) {
            background-color:#333d4a;
        }
        #preview-phone-controls label { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:0 6px; }
        /* 旧版共存时只隐藏旧控件，保留其生命周期与模板就绪标记 */
        body:has(#preview-phone-capsule-toggle) :is(#preview-capsule-controls, #preview-capsule-overlay) { display:none !important; }
        #preview-phone-capsule { position:absolute; pointer-events:none; }
        #preview-phone-capsule svg { display:block; width:100%; height:100%; }
        .preview-phone-toolbar :is(#preview-phone-capsule-toggle, #preview-phone-position, #preview-phone-settings button) {
            display:grid; place-items:center; width:32px; height:32px; padding:0; border-radius:6px;
        }
        :is(#preview-phone-position, #preview-phone-settings button) svg {
            width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:2;
            stroke-linecap:round; stroke-linejoin:round; pointer-events:none;
        }
        #preview-phone-position:has(+ #preview-phone-settings:popover-open) { background-color:#414d5d; }
        #preview-phone-capsule-controls #preview-phone-platform { anchor-name:--preview-platform; field-sizing:content; background-color:#333d4a; }
        #preview-phone-capsule-controls #preview-phone-platform::picker(select) { position-anchor:--preview-platform; }
        #preview-phone-position { anchor-name:--preview-position; }
        #preview-phone-settings {
            position:fixed; position-anchor:--preview-position; inset:auto; top:anchor(bottom, 42px);
            left:clamp(8px, calc(anchor(right, 288px) - 280px), 100dvw - 288px);
            box-sizing:border-box; width:min(280px, 100dvw - 16px); max-height:calc(100dvh - 60px);
            margin:5px 0 0; padding:12px; color:#eaf1fa; font:400 12px/18px system-ui,sans-serif;
            border:1px solid #414b57; border-radius:10px; background:oklch(25.33% .016 252.42);
            box-shadow:0 8px 24px #0006; color-scheme:dark;
        }
        #preview-phone-settings:popover-open {
            display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px 12px; align-items:center;
        }
        #preview-phone-settings strong { font-size:13px; font-weight:600; }
        #preview-phone-settings button { justify-self:end; color:#d1dbec; }
        #preview-phone-settings label {
            display:grid; grid-template-columns:36px 46px auto; align-items:center; gap:7px;
            color:oklch(0.97807 0.029 256.847); white-space:nowrap;
        }
        #preview-phone-settings label span { color:#c4cfdd; line-height:18px; letter-spacing:.02em; }
        @media (max-width:265px) {
            #preview-phone-settings:popover-open { grid-template-columns:1fr auto; }
            #preview-phone-settings label { grid-column:1 / -1; }
        }
        #preview-phone-settings-error { grid-column:1 / -1; color:#ffbd83; }
        #preview-phone-controls .custom-size input { width:64px; }
        #preview-phone-tools [hidden] { display:none !important; }
        .preview-phone-toolbar > #preview-narrow-tools { display:none; }
        @media (max-width:900px) {
            .toolbar.preview-phone-toolbar:not(.hide) {
                display:grid; grid-template-columns:36px minmax(70px,102px) minmax(74px,1fr) 80px;
                gap:8px 0; padding:8px 52px 8px 8px; flex:none;
            }
            .preview-debug-group > .item:has(> #opts-debug-mode) > .preview-toolbar-icon { display:none; }
            .preview-phone-toolbar > #preview-narrow-tools {
                display:grid; place-items:center; grid-area:1 / 4; justify-self:end; width:36px; height:36px; min-height:36px;
                padding:0; background:var(--preview-group); border-radius:10px;
            }
            .preview-phone-toolbar > #preview-narrow-tools[aria-expanded=true] {
                background:var(--preview-accent);
            }
            .preview-phone-toolbar > #preview-phone-tools {
                grid-area:2 / 1 / 3 / 5; justify-self:start; flex-wrap:wrap; max-width:100%;
            }
            .preview-phone-toolbar > [data-preview-accessory] {
                grid-area:4 / 1 / 5 / 5; justify-self:start;
            }
            .preview-phone-toolbar .preview-device-group {
                grid-area:1 / 1 / 2 / 5; justify-self:start; max-width:calc(100% - 44px);
            }
            .preview-phone-toolbar .preview-device-group :is(#view-select, #preview-phone-model) { min-width:0; }
            .preview-phone-toolbar > .preview-debug-group {
                display:none; grid-area:3 / 1 / 4 / 5; min-width:0;
                flex-wrap:wrap; align-items:center; gap:8px;
            }
            .preview-phone-toolbar.preview-tools-open > .preview-debug-group { display:flex; }
            .preview-debug-group > .item:has(> #input-set-fps) { margin-left:-8px; }
            .preview-debug-group > .item:has(> #opts-debug-mode) { order:1; max-width:100%; }
            .preview-phone-toolbar #opts-debug-mode {
                width:auto; min-width:0; max-width:100%; --preview-select-start:10px;
            }
        }
        #preview-phone-model[hidden], .toolbar.preview-phone-model-active :is(#view-select, #opts-device) { display:none; }
        .preview-phone-toolbar #opts-device { max-width:300px; min-width:0; }
        .contentWrap:has(> #GameDiv.preview-phone-legacy) {
            height:100%; min-height:0; justify-content:center; overflow:hidden;
        }
        #GameDiv.preview-phone-active #Cocos2dGameContainer { border-radius:inherit; overflow:hidden; }
        .preview-phone-toolbar:has(#opts-device) > .item:has(> #btn-recompile:only-child),
        .preview-phone-toolbar:has(#opts-device) ~ #recompiling { display:none !important; }
        .preview-phone-toolbar:has(#opts-device) :is(#btn-pause, #btn-step) { border-radius:8px !important; }
        #GameDiv.preview-phone-legacy > :is(#splash, #GameCanvas) {
            width:100% !important; height:100% !important; border-radius:inherit;
        }
        #GameDiv.preview-phone-legacy > #splash { overflow:hidden; }
        #GameDiv.preview-phone-legacy > #splash > .progress-bar {
            top:auto; bottom:10%; margin-top:0 !important;
        }
        #GameDiv.preview-phone-legacy { position:relative; right:auto; bottom:auto; }
        #GameDiv.preview-phone-starting,
        #GameDiv.preview-phone-legacy {
            width:var(--preview-phone-width) !important; height:var(--preview-phone-height) !important;
        }
        #GameDiv.preview-phone-active { flex:none; overflow:visible; isolation:isolate;
            left:var(--preview-phone-center-x, 0px); top:var(--preview-phone-center-y, 0px); }
        #GameDiv.preview-phone-active #Cocos3dGameContainer { border-radius:inherit; overflow:hidden; }
        #GameDiv.preview-phone-active { border-radius:calc(var(--preview-phone-radius) * var(--preview-phone-scale)); }
        #preview-phone-shell { position:absolute; left:0; top:0; border-radius:var(--preview-phone-radius); pointer-events:none; z-index:9;
            transform:scale(var(--preview-phone-scale,1)); transform-origin:0 0;
        }
        #preview-phone-shell[hidden], #preview-phone-shell [hidden] { display:none; }
        #preview-phone-body { position:absolute; pointer-events:none; transform-origin:0 0; z-index:-1;
            --fsh:0 20px 60px rgba(0,0,0,.55); }
        #preview-phone-body > div { position:absolute; }
        #preview-phone-shell .cutout { position:absolute; left:calc(50% + var(--cutout-offset)); top:var(--cutout-top);
            width:var(--cutout-width); height:var(--cutout-height); transform:translateX(-50%); background:#000; }
        [data-preview-phone-shape=drop] .cutout { border-radius:0 0 50% 50%; }
        [data-preview-phone-shape=notch] .cutout { border-radius:0 0 18px 18px; }
        [data-preview-phone-shape=hole] .cutout { border-radius:50%; box-shadow:0 0 0 1.5px #2a2f3a; }
        [data-preview-phone-shape=island] .cutout { border-radius:24px; }
        [data-preview-phone-landscape] #preview-phone-shell .cutout {
            top:calc(50% - var(--cutout-offset)); left:calc(var(--cutout-top) + var(--cutout-height) / 2);
            transform:translate(-50%,-50%) rotate(-90deg); }
        #preview-phone-shell .gesture { position:absolute; width:108px; height:4px; border-radius:2px;
            background:#dfe3ea; left:50%; bottom:10px; transform:translateX(-50%); }
        #preview-phone-shell[data-preview-phone-ios] .gesture { width:134px; height:5px; border-radius:3px; bottom:8px; }
        #preview-phone-shell .safe { position:absolute; border:1px dashed #39ca93; background:#1cc47712; }
        #preview-phone-shell .glass-detail { position:absolute; inset:0; border-radius:inherit; }
    `;
})(WebDefine || (WebDefine = {}));
