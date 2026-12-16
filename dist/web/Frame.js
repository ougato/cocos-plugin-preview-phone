import { DeviceDefine } from "./DeviceDefine.js";
// 按需绘制选中机型的静态外框
export default class Frame {
    /**
     * 生成机身和实体按键
     * @param {Outline} f 机身几何
     * @returns {string} 装饰内容
     */
    static html(f) {
        const m = DeviceDefine.METAL[f.m], key = "linear-gradient(90deg," + m[0] + "," + m[1] + "," + m[0] + ")";
        let h = "";
        /**
         * 添加机身装饰
         * @param {string} css 装饰样式
         */
        function box(css) {
            h += '<div style="' + css + '"></div>';
        }
        /**
         * 绘制机身按键
         * @param {boolean} flush 是否与边框齐平
         */
        function keys(flush) {
            for (const b of f.btn) {
                if (!b[3] !== flush) {
                    continue;
                }
                if (flush) {
                    box((b[0] === "l" ? "left" : "right") +
                        ":0;top:" +
                        (b[1] - b[2] / 2) +
                        "px;width:3px;height:" +
                        b[2] +
                        "px;border-radius:1.5px;background:#2b2a28");
                }
                else if (b[0] === "t") {
                    box("left:" +
                        (b[1] - b[2] / 2) +
                        "px;top:" +
                        -b[3] +
                        "px;width:" +
                        b[2] +
                        "px;height:" +
                        (b[3] + 1) +
                        "px;border-radius:2px;background:" +
                        (b[4] || key));
                }
                else {
                    box((b[0] === "l" ? "left" : "right") +
                        ":" +
                        -b[3] +
                        "px;top:" +
                        (b[1] - b[2] / 2) +
                        "px;width:" +
                        (b[3] + 1) +
                        "px;height:" +
                        b[2] +
                        "px;border-radius:2px;background:" +
                        (b[4] || key));
                }
            }
        }
        keys(false); // first: the body covers their inner end
        if (f.hinge) {
            box("left:-4px;top:30px;bottom:30px;width:8px;border-radius:4px;background:linear-gradient(90deg,#1b1e24,#4a5160,#2b2f38)");
        }
        box("inset:0;border-radius:" +
            f.br +
            "px;box-shadow:var(--fsh);background:" +
            (f.bg ||
                "linear-gradient(90deg," +
                    m[0] +
                    "," +
                    m[1] +
                    " 5%," +
                    m[2] +
                    " 13%," +
                    m[2] +
                    " 87%," +
                    m[1] +
                    " 95%," +
                    m[0] +
                    ")"));
        box("inset:" + f.rim + "px;border-radius:" + (f.br - f.rim) + "px;background:#040405");
        keys(true); // flush keys lie on the body
        if (f.slit) {
            box("left:" +
                (f.bw - f.slit[1]) / 2 +
                "px;top:" +
                (f.slit[0] - f.slit[2] / 2) +
                "px;width:" +
                f.slit[1] +
                "px;height:" +
                f.slit[2] +
                "px;border-radius:" +
                f.slit[2] / 2 +
                "px;background:#1a1b1f");
        }
        if (f.cam) {
            box("left:" +
                (f.cam[0] - f.cam[2] / 2) +
                "px;top:" +
                (f.cam[1] - f.cam[2] / 2) +
                "px;width:" +
                f.cam[2] +
                "px;height:" +
                f.cam[2] +
                "px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#2a3550,#07080c 70%)");
        }
        if (f.home) {
            box("left:" +
                (f.home[0] - f.home[2] / 2) +
                "px;top:" +
                (f.home[1] - f.home[2] / 2) +
                "px;width:" +
                f.home[2] +
                "px;height:" +
                f.home[2] +
                "px;border-radius:50%;box-sizing:border-box;border:2.5px solid #3c3f46;background:#08090b");
        }
        return h;
    }
    /**
     * 计算水滴与刘海的遮罩路径
     * @param {string} kind 开孔轮廓
     * @param {number} w 宽度
     * @param {number} h 高度
     * @param {number} r 圆角
     * @param {number} f 外扩宽度
     * @returns {string} CSS 路径
     */
    static cutPath(kind, w, h, r, f) {
        const arc = w / 2 - 8;
        const path = kind === "u"
            ? `M0 0L${w} 0C${w - 5} 0 ${w - 8} 2 ${w - 8} 7L${w - 8} 8A${arc} ${arc} 0 0 1 8 8L8 7C8 2 5 0 0 0`
            : `M0 0L${w} 0Q${w - f} 0 ${w - f} ${f}L${w - f} ${h - r}A${r} ${r} 0 0 1 ${w - f - r} ${h}L${f + r} ${h}A${r} ${r} 0 0 1 ${f} ${h - r}L${f} ${f}Q${f} 0 0 0`;
        return "path('" + path + "Z')";
    }
    /**
     * 匹配机型边框并按同系列尺寸缩放
     * @param {string} key 机型标识
     * @param {Device} device 逻辑视口
     * @returns {Outline} 机身几何
     */
    static resolve(key, device) {
        const frames = DeviceDefine.FRAMES;
        if (Object.hasOwn(frames, key)) {
            return frames[key];
        }
        const family = device.home
            ? frames.classic
            : device.shape === "notch"
                ? frames.notch
                : device.shape === "island"
                    ? frames.island
                    : device.shape === "hole" && device.group === "Google Pixel"
                        ? frames.hole
                        : null;
        if (family) {
            const referenceWidth = family === frames.classic
                ? 375
                : family === frames.notch
                    ? 390
                    : family === frames.island
                        ? 440
                        : 412;
            const referenceHeight = family === frames.classic
                ? 667
                : family === frames.notch
                    ? 844
                    : family === frames.island
                        ? 956
                        : 915;
            const bw = family.bw + device.width - referenceWidth;
            const bh = family.bh + device.height - referenceHeight;
            const { iosOpening, hole, ...outline } = family;
            return {
                ...outline,
                bw: bw,
                bh: bh,
                sr: device.radius,
                cam: family.cam && [family.cam[0] + (bw - family.bw) / 2, ...family.cam.slice(1)],
                home: family.home && [bw / 2, bh - (family.bh - family.home[1]), family.home[2]],
                btn: family.btn.map((button) => [
                    button[0],
                    (button[1] * bh) / family.bh,
                    button[2],
                    button[3],
                    button[4],
                ]),
            };
        }
        return {
            bw: device.width + 26,
            bh: device.height + 34,
            sx: 13,
            sy: 17,
            br: 34,
            rim: 3,
            sr: device.radius,
            m: "dark",
            bg: "#3a4152",
            slit: [10.5, 54, 5],
            btn: [["r", 119, 52, 3, "#3a4152"]],
        };
    }
}
