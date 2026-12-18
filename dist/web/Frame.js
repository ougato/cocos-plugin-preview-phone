import { DeviceDefine } from "./DeviceDefine.js";
/**
 * 按需绘制选中机型的静态外框
 */
export default class Frame {
    /**
     * 生成机身和实体按键
     * @param {DeviceTypes.Outline} frame 机身几何
     * @returns {string} 装饰内容
     */
    static html(frame) {
        const metal = DeviceDefine.METAL[frame.m];
        const gradient = "linear-gradient(90deg," + metal[0] + "," + metal[1] + "," + metal[0] + ")";
        let html = "";
        /**
         * 添加机身装饰
         * @param {string} css 装饰样式
         */
        function box(css) {
            html += `<div style="${css}"></div>`;
        }
        /**
         * 绘制机身按键
         * @param {boolean} flush 是否与边框齐平
         */
        function keys(flush) {
            for (const button of frame.btn) {
                if ((button[3] === 0) !== flush) {
                    continue;
                }
                if (flush) {
                    box((button[0] === DeviceDefine.Side.LEFT ? "left" : "right") +
                        ":0;top:" +
                        (button[1] - button[2] / 2) +
                        "px;width:3px;height:" +
                        button[2] +
                        "px;border-radius:1.5px;background:#2b2a28");
                }
                else if (button[0] === DeviceDefine.Side.TOP) {
                    box("left:" +
                        (button[1] - button[2] / 2) +
                        "px;top:" +
                        -button[3] +
                        "px;width:" +
                        button[2] +
                        "px;height:" +
                        (button[3] + 1) +
                        "px;border-radius:2px;background:" +
                        (button[4] || gradient));
                }
                else {
                    box((button[0] === DeviceDefine.Side.LEFT ? "left" : "right") +
                        ":" +
                        -button[3] +
                        "px;top:" +
                        (button[1] - button[2] / 2) +
                        "px;width:" +
                        (button[3] + 1) +
                        "px;height:" +
                        button[2] +
                        "px;border-radius:2px;background:" +
                        (button[4] || gradient));
                }
            }
        }
        // 先绘制凸起按键，让机身遮住内侧
        keys(false);
        if (frame.hinge) {
            box("left:-4px;top:30px;bottom:30px;width:8px;border-radius:4px;background:linear-gradient(90deg,#1b1e24,#4a5160,#2b2f38)");
        }
        box("inset:0;border-radius:" +
            frame.br +
            "px;box-shadow:var(--fsh);background:" +
            (frame.bg ||
                "linear-gradient(90deg," +
                    metal[0] +
                    "," +
                    metal[1] +
                    " 5%," +
                    metal[2] +
                    " 13%," +
                    metal[2] +
                    " 87%," +
                    metal[1] +
                    " 95%," +
                    metal[0] +
                    ")"));
        box("inset:" + frame.rim + "px;border-radius:" + (frame.br - frame.rim) + "px;background:#040405");
        // 齐平按键覆盖在机身表面
        keys(true);
        if (frame.slit) {
            box("left:" +
                (frame.bw - frame.slit[1]) / 2 +
                "px;top:" +
                (frame.slit[0] - frame.slit[2] / 2) +
                "px;width:" +
                frame.slit[1] +
                "px;height:" +
                frame.slit[2] +
                "px;border-radius:" +
                frame.slit[2] / 2 +
                "px;background:#1a1b1f");
        }
        if (frame.cam) {
            box("left:" +
                (frame.cam[0] - frame.cam[2] / 2) +
                "px;top:" +
                (frame.cam[1] - frame.cam[2] / 2) +
                "px;width:" +
                frame.cam[2] +
                "px;height:" +
                frame.cam[2] +
                "px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#2a3550,#07080c 70%)");
        }
        if (frame.home) {
            box("left:" +
                (frame.home[0] - frame.home[2] / 2) +
                "px;top:" +
                (frame.home[1] - frame.home[2] / 2) +
                "px;width:" +
                frame.home[2] +
                "px;height:" +
                frame.home[2] +
                "px;border-radius:50%;box-sizing:border-box;border:2.5px solid #3c3f46;background:#08090b");
        }
        return html;
    }
    /**
     * 计算水滴与刘海的遮罩路径
     * @param {DeviceDefine.Shape} kind 开孔轮廓
     * @param {number} width 宽度
     * @param {number} height 高度
     * @param {number} radius 圆角
     * @param {number} flare 外扩宽度
     * @returns {string} CSS 路径
     */
    static cutPath(kind, width, height, radius, flare) {
        const arc = width / 2 - 8;
        const path = kind === DeviceDefine.Shape.DROP
            ? `M0 0L${width} 0C${width - 5} 0 ${width - 8} 2 ${width - 8} 7L${width - 8} 8A${arc} ${arc} 0 0 1 8 8L8 7C8 2 5 0 0 0`
            : `M0 0L${width} 0Q${width - flare} 0 ${width - flare} ${flare}L${width - flare} ${height - radius}A${radius} ${radius} 0 0 1 ${width - flare - radius} ${height}L${flare + radius} ${height}A${radius} ${radius} 0 0 1 ${flare} ${height - radius}L${flare} ${flare}Q${flare} 0 0 0`;
        return "path('" + path + "Z')";
    }
    /**
     * 匹配机型边框并按同系列尺寸缩放
     * @param {string} key 机型标识
     * @param {DeviceTypes.Device} device 逻辑视口
     * @returns {DeviceTypes.Outline} 机身几何
     */
    static resolve(key, device) {
        const frames = DeviceDefine.FRAMES;
        if (Object.hasOwn(frames, key)) {
            return frames[key];
        }
        let familyKey;
        if (device.home) {
            familyKey = DeviceDefine.Shape.CLASSIC;
        }
        else if (device.shape === DeviceDefine.Shape.NOTCH || device.shape === DeviceDefine.Shape.ISLAND) {
            familyKey = device.shape;
        }
        else if (device.shape === DeviceDefine.Shape.HOLE && device.group === DeviceDefine.Group.PIXEL) {
            familyKey = DeviceDefine.Shape.HOLE;
        }
        if (familyKey) {
            const family = frames[familyKey];
            const reference = DeviceDefine.DEVICES[familyKey];
            const bw = family.bw + device.width - reference.width;
            const bh = family.bh + device.height - reference.height;
            const { iosOpening, hole, ...outline } = family;
            /**
             * 同步缩放按键间距和长度，避免短屏上的相邻按键重叠
             * @param {DeviceTypes.Outline["btn"][number]} button 系列按键
             * @returns {DeviceTypes.Outline["btn"][number]} 当前机身上的按键
             */
            function scaleButton(button) {
                const scale = button[0] === DeviceDefine.Side.TOP ? bw / family.bw : bh / family.bh;
                return [button[0], button[1] * scale, button[2] * scale, button[3], button[4]];
            }
            return {
                ...outline,
                bw: bw,
                bh: bh,
                sr: device.radius,
                cam: family.cam && [family.cam[0] + (bw - family.bw) / 2, ...family.cam.slice(1)],
                home: family.home && [bw / 2, bh - (family.bh - family.home[1]), family.home[2]],
                btn: family.btn.map(scaleButton),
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
            m: DeviceDefine.Material.DARK,
            bg: "#3a4152",
            slit: [10.5, 54, 5],
            btn: [[DeviceDefine.Side.RIGHT, 119, 52, 3, "#3a4152"]],
        };
    }
}
