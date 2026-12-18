import { CapsuleDefine } from "./CapsuleDefine.js";
import { DeviceDefine } from "./DeviceDefine.js";
// 与机身共用同一逻辑坐标系，缩放和旋转由手机预览统一处理
export default class Capsule {
    /**
     * 复用手机工具栏生命周期，关闭时不注册额外帧循环
     * @param {HTMLElement} controls 手机控件
     * @param {HTMLElement} shell 屏幕层
     * @param {AbortSignal} signal 会话信号
     * @param {() => void} update 复用预览刷新队列
     */
    constructor(controls, shell, signal, update) {
        this._group = document.createElement("div");
        this._button = document.createElement("button");
        this._platform = document.createElement("select");
        this._overlay = document.createElement("div");
        this._position = document.createElement("button");
        this._panel = document.createElement("div");
        this._fields = [];
        this._heading = document.createElement("strong");
        this._error = document.createElement("div");
        this._edited = new Set();
        this._base = CapsuleDefine.Platform.WECHAT;
        this._enabled = false;
        const options = { signal: signal };
        const button = this._button;
        const platform = this._platform;
        button.type = "button";
        button.id = "preview-phone-capsule-toggle";
        button.setAttribute("aria-label", "胶囊预览");
        button.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <rect x="1.75" y="4.75" width="16.5" height="10.5" rx="5.25" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="6.5" cy="10" r="1"/><circle cx="10" cy="10" r="1"/><circle cx="13.5" cy="10" r="1"/>
        </svg>`;
        platform.id = "preview-phone-platform";
        platform.setAttribute("aria-label", "胶囊平台");
        platform.add(new Option("微信", CapsuleDefine.Platform.WECHAT));
        platform.add(new Option("抖音", CapsuleDefine.Platform.DOUYIN));
        platform.add(new Option("自定义", CapsuleDefine.Platform.CUSTOM));
        this._position.type = "button";
        this._position.title = "调整胶囊位置和尺寸";
        this._position.setAttribute("aria-label", this._position.title);
        this._position.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 7h3m6 0h9M3 17h9m6 0h3"/>
            <circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
        </svg>`;
        this._position.id = "preview-phone-position";
        this._panel.id = "preview-phone-settings";
        this._panel.setAttribute("popover", "auto");
        this._position.setAttribute("popovertarget", this._panel.id);
        const reset = document.createElement("button");
        reset.type = "button";
        reset.title = "重置胶囊位置和尺寸";
        reset.setAttribute("aria-label", reset.title);
        reset.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1.4 7"/>
        </svg>`;
        this._heading.id = "preview-phone-settings-title";
        this._panel.setAttribute("role", "group");
        this._panel.setAttribute("aria-labelledby", this._heading.id);
        this._panel.append(this._heading, reset);
        this._error.id = "preview-phone-settings-error";
        this._error.setAttribute("role", "status");
        this._error.hidden = true;
        for (const title of ["右边距", "上边距", "宽度", "高度"]) {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "number";
            input.min = "0";
            input.step = "any";
            input.setAttribute("aria-describedby", this._error.id);
            const unit = document.createElement("span");
            unit.textContent = "px";
            unit.setAttribute("aria-hidden", "true");
            label.append(title, input, unit);
            this._fields.push(input);
            this._panel.append(label);
        }
        this._panel.append(this._error);
        this._overlay.id = "preview-phone-capsule";
        this._overlay.hidden = true;
        shell.prepend(this._overlay);
        this._group.id = "preview-phone-capsule-controls";
        this._group.setAttribute("role", "group");
        this._group.setAttribute("aria-label", "小游戏胶囊");
        this._group.append(button, platform, this._position, this._panel);
        controls.after(this._group);
        this.restore();
        const change = () => {
            this.save();
            update();
        };
        button.addEventListener("click", () => {
            this._enabled = !this._enabled;
            change();
        }, options);
        platform.addEventListener("change", () => {
            if (platform.value !== CapsuleDefine.Platform.CUSTOM) {
                this._base = platform.value === CapsuleDefine.Platform.DOUYIN
                    ? CapsuleDefine.Platform.DOUYIN : CapsuleDefine.Platform.WECHAT;
            }
            this._edited.clear();
            change();
        }, options);
        this._panel.addEventListener("input", (event) => {
            if (event.target instanceof HTMLInputElement) {
                this._edited.add(event.target);
                change();
            }
        }, options);
        reset.addEventListener("click", () => {
            this._edited.clear();
            change();
        }, options);
    }
    /**
     * 自定义只覆盖手动修改的字段，其他值跟随机型、方向与上次选择的平台
     * @param {string} model 手机机型，空值表示退出手机模式
     * @param {boolean} landscape 当前旋转状态
     * @param {number} width 逻辑宽度
     * @param {number} height 逻辑高度
     * @param {number} radius 屏幕圆角
     */
    render(model, landscape, width, height, radius) {
        const platform = this._platform.value;
        const custom = platform === CapsuleDefine.Platform.CUSTOM;
        const wechat = this._base === CapsuleDefine.Platform.WECHAT;
        const button = this._button;
        const overlay = this._overlay;
        this._group.hidden = !model;
        this._position.hidden = !model || !custom;
        if (this._position.hidden && this._panel.hidePopover && this._panel.matches(":popover-open")) {
            this._panel.hidePopover();
        }
        const row = DeviceDefine.CAPSULES[wechat ? "wechat" : "douyin"].get(model);
        const profile = wechat ? CapsuleDefine.WECHAT_STYLE : CapsuleDefine.DOUYIN_STYLE;
        const estimated = !custom && !row;
        const offset = row?.[landscape ? 4 : 3] ?? DeviceDefine.estimateTop(model, wechat, landscape, radius);
        const defaults = [profile.right, offset, profile.width, CapsuleDefine.HEIGHT];
        const [right, top, w, h] = custom && model
            ? this.customBounds(defaults, width, height, wechat)
            : defaults;
        const visible = Boolean(model) && this._enabled;
        button.title = estimated ? "胶囊预览（估算位置，可自定义）" : "胶囊预览";
        button.setAttribute("aria-description", button.title);
        overlay.dataset.source = custom ? "custom" : estimated ? "estimated" : "measured";
        button.classList.toggle("checked", visible);
        button.setAttribute("aria-pressed", String(visible));
        overlay.hidden = !visible;
        if (!visible) {
            return;
        }
        if (overlay.dataset.platform !== this._base) {
            overlay.dataset.platform = this._base;
            overlay.innerHTML = wechat ? CapsuleDefine.DARK : CapsuleDefine.LIGHT;
        }
        Object.assign(overlay.style, {
            right: right + "px",
            top: top + "px",
            width: w + "px",
            height: h + "px",
        });
    }
    /**
     * 允许平台预设贴近圆角。输入尚未完成或超出视口时回退到平台值，避免禁用开关
     * @param {number[]} defaults 上一平台在当前视口的边距和尺寸
     * @param {number} width 逻辑宽度
     * @param {number} height 逻辑高度
     * @param {boolean} wechat 是否使用微信外观
     * @returns {number[]} 当前可绘制的边距和尺寸
     */
    customBounds(defaults, width, height, wechat) {
        const title = wechat ? "微信胶囊" : "抖音胶囊";
        if (this._heading.textContent !== title) {
            this._heading.textContent = title;
        }
        const values = this._fields.map((field, index) => {
            if (!this._edited.has(field) && field.valueAsNumber !== defaults[index]) {
                field.value = String(defaults[index]);
            }
            return field.valueAsNumber;
        });
        const [right, top, w, h] = values;
        let error = "";
        if (!values.every(Number.isFinite)) {
            error = "请填写全部数值";
        }
        else if (right < 0 || top < 0) {
            error = "边距不能为负数";
        }
        else if (h < 16 || w < h * 2) {
            error = "高度至少 16 px，宽度至少为高度的两倍";
        }
        else if (right + w > width || top + h > height) {
            error = "胶囊超出屏幕，请减小边距或尺寸";
        }
        const message = error ? error + "，暂用平台默认值" : "";
        if (this._error.textContent !== message) {
            this._error.textContent = message;
            this._error.hidden = !error;
        }
        return error ? defaults : values;
    }
    // 浏览器禁用存储时沿用会话内设置
    save() {
        try {
            localStorage.setItem(CapsuleDefine.STORAGE, JSON.stringify({
                enabled: this._enabled,
                platform: this._platform.value,
                base: this._base,
                fields: this._fields.map((field) => this._edited.has(field) ? field.value : null),
            }));
        }
        catch {
            // 隐私模式可能禁止写入
        }
    }
    // 仅恢复本插件已知的选项
    restore() {
        try {
            const saved = JSON.parse(localStorage.getItem(CapsuleDefine.STORAGE) || "null");
            if (!saved || typeof saved !== "object") {
                return;
            }
            this._enabled = "enabled" in saved && saved.enabled === true;
            if ("platform" in saved && typeof saved.platform === "string"
                && Array.from(this._platform.options).some((item) => item.value === saved.platform)) {
                this._platform.value = saved.platform;
            }
            const custom = this._platform.value === CapsuleDefine.Platform.CUSTOM;
            const base = custom && "base" in saved ? saved.base : this._platform.value;
            this._base = base === CapsuleDefine.Platform.DOUYIN ? CapsuleDefine.Platform.DOUYIN : CapsuleDefine.Platform.WECHAT;
            if (custom && "base" in saved && "fields" in saved && Array.isArray(saved.fields)) {
                for (const [i, field] of this._fields.entries()) {
                    const value = saved.fields[i];
                    if (typeof value === "string" && value && Number.isFinite(Number(value))) {
                        field.value = value;
                        this._edited.add(field);
                    }
                }
            }
        }
        catch {
            // 存储不可读或内容损坏时使用默认值
        }
    }
}
