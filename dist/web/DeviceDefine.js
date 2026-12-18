/* Phone Sim portions
MIT License

Copyright (c) 2026 Lasha Kandelaki

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
import { CapsuleDefine } from "./CapsuleDefine.js";
// Phone Sim 8071dd3 和 Chromium DevTools ce747ba 的设备数据
export var DeviceDefine;
(function (DeviceDefine) {
    // 屏幕外形
    let Shape;
    (function (Shape) {
        // 经典直屏
        Shape["CLASSIC"] = "classic";
        // 刘海屏
        Shape["NOTCH"] = "notch";
        // 灵动岛
        Shape["ISLAND"] = "island";
        // 水滴屏
        Shape["DROP"] = "drop";
        // 打孔屏
        Shape["HOLE"] = "hole";
        // 通用边框
        Shape["GENERIC"] = "generic";
        // 平板
        Shape["TABLET"] = "tablet";
    })(Shape = DeviceDefine.Shape || (DeviceDefine.Shape = {}));
    // 机型分组
    let Group;
    (function (Group) {
        // 平台专有逻辑视口，采用通用边框
        Group["WECHAT"] = "\u5FAE\u4FE1\u6A21\u62DF\u5668";
        Group["DOUYIN"] = "\u6296\u97F3\u6A21\u62DF\u5668";
        // Apple iPhone 设备
        Group["IPHONE"] = "Apple iPhone";
        // Google Pixel 设备
        Group["PIXEL"] = "Google Pixel";
        // Samsung Galaxy 设备
        Group["GALAXY"] = "Samsung Galaxy";
        // 通用设备
        Group["GENERIC"] = "\u901A\u7528";
        // 平板设备
        Group["TABLET"] = "\u5E73\u677F";
    })(Group = DeviceDefine.Group || (DeviceDefine.Group = {}));
    // 按键所在边缘
    let Side;
    (function (Side) {
        // 左侧
        Side["LEFT"] = "l";
        // 右侧
        Side["RIGHT"] = "r";
        // 顶部
        Side["TOP"] = "t";
    })(Side = DeviceDefine.Side || (DeviceDefine.Side = {}));
    // 机身材质
    let Material;
    (function (Material) {
        // Dark 渐变
        Material["DARK"] = "dark";
        // Medium 渐变
        Material["MEDIUM"] = "mid";
        // Aluminum 渐变
        Material["ALUMINUM"] = "alu";
        // Pixel 渐变
        Material["PIXEL"] = "px";
        // Titanium 渐变
        Material["TITANIUM"] = "ti";
        // GalaxyA15 渐变
        Material["GALAXY_A15"] = "a15";
        // Samsung 渐变
        Material["SAMSUNG"] = "sam";
    })(Material = DeviceDefine.Material || (DeviceDefine.Material = {}));
    // 按原有选择标识保存机型
    DeviceDefine.DEVICES = {
        // iPhone 6
        iphone6: {
            // 显示名称
            name: "iPhone 6",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 6 Plus
        iphone6Plus: {
            // 显示名称
            name: "iPhone 6 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 736,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 6s
        iphone6s: {
            // 显示名称
            name: "iPhone 6s",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 6s Plus
        iphone6sPlus: {
            // 显示名称
            name: "iPhone 6s Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 736,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 7
        iphone7: {
            // 显示名称
            name: "iPhone 7",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 7 Plus
        iphone7Plus: {
            // 显示名称
            name: "iPhone 7 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 736,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 8
        iphone8: {
            // 显示名称
            name: "iPhone 8",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone 8 Plus
        iphone8Plus: {
            // 显示名称
            name: "iPhone 8 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 736,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone X
        iphoneX: {
            // 显示名称
            name: "iPhone X",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 812,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone XR
        iphoneXR: {
            // 显示名称
            name: "iPhone XR",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 896,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone XS
        iphoneXS: {
            // 显示名称
            name: "iPhone XS",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 812,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone XS Max
        iphoneXSMax: {
            // 显示名称
            name: "iPhone XS Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 896,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 11
        iphone11: {
            // 显示名称
            name: "iPhone 11",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 896,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 11 Pro
        iphone11Pro: {
            // 显示名称
            name: "iPhone 11 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 812,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 11 Pro Max
        iphone11ProMax: {
            // 显示名称
            name: "iPhone 11 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 414,
            // 竖屏高度，单位为逻辑像素
            height: 896,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 12 mini
        iphone12Mini: {
            // 显示名称
            name: "iPhone 12 mini",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 812,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 12
        iphone12: {
            // 显示名称
            name: "iPhone 12",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 12 Pro
        iphone12Pro: {
            // 显示名称
            name: "iPhone 12 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 12 Pro Max
        iphone12ProMax: {
            // 显示名称
            name: "iPhone 12 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 428,
            // 竖屏高度，单位为逻辑像素
            height: 926,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [209, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [44, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 44, 21, 44],
        },
        // iPhone 13 mini
        iphone13Mini: {
            // 显示名称
            name: "iPhone 13 mini",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 812,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 13
        iphone13: {
            // 显示名称
            name: "iPhone 13",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 13 Pro
        iphone13Pro: {
            // 显示名称
            name: "iPhone 13 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 13 Pro Max
        iphone13ProMax: {
            // 显示名称
            name: "iPhone 13 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 428,
            // 竖屏高度，单位为逻辑像素
            height: 926,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 14
        notch: {
            // 显示名称
            name: "iPhone 14",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 14 Plus
        iphone14Plus: {
            // 显示名称
            name: "iPhone 14 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 428,
            // 竖屏高度，单位为逻辑像素
            height: 926,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 14 Pro
        iphone14Pro: {
            // 显示名称
            name: "iPhone 14 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 393,
            // 竖屏高度，单位为逻辑像素
            height: 852,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 14 Pro Max
        iphone14ProMax: {
            // 显示名称
            name: "iPhone 14 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 430,
            // 竖屏高度，单位为逻辑像素
            height: 932,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 15
        iphone15: {
            // 显示名称
            name: "iPhone 15",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 393,
            // 竖屏高度，单位为逻辑像素
            height: 852,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 15 Plus
        iphone15Plus: {
            // 显示名称
            name: "iPhone 15 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 430,
            // 竖屏高度，单位为逻辑像素
            height: 932,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 15 Pro
        iphone15Pro: {
            // 显示名称
            name: "iPhone 15 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 393,
            // 竖屏高度，单位为逻辑像素
            height: 852,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 15 Pro Max
        iphone15ProMax: {
            // 显示名称
            name: "iPhone 15 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 430,
            // 竖屏高度，单位为逻辑像素
            height: 932,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 16e
        iphone16e: {
            // 显示名称
            name: "iPhone 16e",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 16
        iphone16: {
            // 显示名称
            name: "iPhone 16",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 393,
            // 竖屏高度，单位为逻辑像素
            height: 852,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 16 Plus
        iphone16Plus: {
            // 显示名称
            name: "iPhone 16 Plus",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 430,
            // 竖屏高度，单位为逻辑像素
            height: 932,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [59, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 59, 21, 59],
        },
        // iPhone 16 Pro
        iphone16Pro: {
            // 显示名称
            name: "iPhone 16 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 402,
            // 竖屏高度，单位为逻辑像素
            height: 874,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 16 Pro Max
        island: {
            // 显示名称
            name: "iPhone 16 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 440,
            // 竖屏高度，单位为逻辑像素
            height: 956,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 17e
        iphone17e: {
            // 显示名称
            name: "iPhone 17e",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 390,
            // 竖屏高度，单位为逻辑像素
            height: 844,
            // 屏幕外形
            shape: Shape.NOTCH,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [162, 34, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [47, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 47, 21, 47],
        },
        // iPhone 17
        iphone17: {
            // 显示名称
            name: "iPhone 17",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 402,
            // 竖屏高度，单位为逻辑像素
            height: 874,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 17 Pro
        iphone17Pro: {
            // 显示名称
            name: "iPhone 17 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 402,
            // 竖屏高度，单位为逻辑像素
            height: 874,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 17 Pro Max
        iphone17ProMax: {
            // 显示名称
            name: "iPhone 17 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 440,
            // 竖屏高度，单位为逻辑像素
            height: 956,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone Air
        iphoneAir: {
            // 显示名称
            name: "iPhone Air",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 420,
            // 竖屏高度，单位为逻辑像素
            height: 912,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [125, 37, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 18 Pro
        iphone18Pro: {
            // 显示名称
            name: "iPhone 18 Pro",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 402,
            // 竖屏高度，单位为逻辑像素
            height: 874,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [95, 30, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone 18 Pro Max
        iphone18ProMax: {
            // 显示名称
            name: "iPhone 18 Pro Max",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 440,
            // 竖屏高度，单位为逻辑像素
            height: 956,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [95, 30, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [62, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 62, 21, 62],
        },
        // iPhone Duo · 外屏
        iphoneDuoOuter: {
            // 显示名称
            name: "iPhone Duo · 外屏",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 466,
            // 竖屏高度，单位为逻辑像素
            height: 678,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [95, 30, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [54, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 54, 21, 54],
        },
        // iPhone Duo · 内屏
        iphoneDuoInner: {
            // 显示名称
            name: "iPhone Duo · 内屏",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 669,
            // 竖屏高度，单位为逻辑像素
            height: 951,
            // 屏幕外形
            shape: Shape.ISLAND,
            // 圆角半径，单位为逻辑像素
            radius: 55,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [95, 30, 14, 0],
            // 竖屏安全区，上右下左
            portrait: [54, 0, 34, 0],
            // 横屏安全区，上右下左
            landscape: [0, 54, 21, 54],
        },
        // iPhone SE（第 1 代）
        iphoneSE1: {
            // 显示名称
            name: "iPhone SE（第 1 代）",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 320,
            // 竖屏高度，单位为逻辑像素
            height: 568,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone SE（第 2 代）
        iphoneSE2: {
            // 显示名称
            name: "iPhone SE（第 2 代）",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // iPhone SE（第 3 代）
        classic: {
            // 显示名称
            name: "iPhone SE（第 3 代）",
            // 机型分组
            group: Group.IPHONE,
            // 竖屏宽度，单位为逻辑像素
            width: 375,
            // 竖屏高度，单位为逻辑像素
            height: 667,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 是否有实体主屏键
            home: true,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // Galaxy A15
        drop: {
            // 显示名称
            name: "Galaxy A15",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 360,
            // 竖屏高度，单位为逻辑像素
            height: 800,
            // 屏幕外形
            shape: Shape.DROP,
            // 圆角半径，单位为逻辑像素
            radius: 22,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [44, 22, 0, 0],
            // 竖屏安全区，上右下左
            portrait: [42, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 42],
        },
        // Galaxy Z Fold7 · 折叠
        fold7Closed: {
            // 显示名称
            name: "Galaxy Z Fold7 · 折叠",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 360,
            // 竖屏高度，单位为逻辑像素
            height: 840,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 7,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [19, 19, 11.5, 0],
            // 竖屏安全区，上右下左
            portrait: [40, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 40],
        },
        // Galaxy Z Fold7 · 展开
        fold7Open: {
            // 显示名称
            name: "Galaxy Z Fold7 · 展开",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 984,
            // 竖屏高度，单位为逻辑像素
            height: 1092,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 9,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [30, 30, 12.5, 251],
            // 竖屏安全区，上右下左
            portrait: [45, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 45],
        },
        // Pixel 5
        pixel5: {
            // 显示名称
            name: "Pixel 5",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 393,
            // 竖屏高度，单位为逻辑像素
            height: 851,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 39,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [28.4, 28.4, 13.8, -167],
            // 竖屏安全区，上右下左
            portrait: [43, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 43],
        },
        // Pixel 6 Pro
        pixel6Pro: {
            // 显示名称
            name: "Pixel 6 Pro",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 892,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 19,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [24, 24, 8.6, 0],
            // 竖屏安全区，上右下左
            portrait: [36, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 36],
        },
        // Pixel 8
        hole: {
            // 显示名称
            name: "Pixel 8",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 915,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 39.6,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [27.6, 27.6, 11.2, 0],
            // 竖屏安全区，上右下左
            portrait: [42, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 42],
        },
        // iPad mini 5
        ipadMini5: {
            // 显示名称
            name: "iPad mini 5",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 768,
            // 竖屏高度，单位为逻辑像素
            height: 1024,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 圆角半径，单位为逻辑像素
            radius: 0,
            // 竖屏安全区，上右下左
            portrait: [20, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [20, 0, 0, 0],
        },
        // iPad (A16)
        ipadA16: {
            // 显示名称
            name: "iPad (A16)",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 820,
            // 竖屏高度，单位为逻辑像素
            height: 1180,
            // 屏幕外形
            shape: Shape.TABLET,
            // 圆角半径，单位为逻辑像素
            radius: 25,
            // 竖屏安全区，上右下左
            portrait: [24, 0, 20, 0],
            // 横屏安全区，上右下左
            landscape: [24, 0, 20, 0],
        },
        // 小型平板
        smallTablet: {
            // 显示名称
            name: "小型平板",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 600,
            // 竖屏高度，单位为逻辑像素
            height: 960,
            // 屏幕外形
            shape: Shape.TABLET,
            // 圆角半径，单位为逻辑像素
            radius: 18,
            // 竖屏安全区，上右下左
            portrait: [24, 0, 20, 0],
            // 横屏安全区，上右下左
            landscape: [24, 0, 20, 0],
        },
        // Pixel 11
        pixel11: {
            // 显示名称
            name: "Pixel 11",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 924,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 56,
            // 竖屏安全区，上右下左
            portrait: [49, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 49],
        },
        // Pixel 11 Pro
        pixel11Pro: {
            // 显示名称
            name: "Pixel 11 Pro",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 427,
            // 竖屏高度，单位为逻辑像素
            height: 952,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 59.5,
            // 竖屏安全区，上右下左
            portrait: [50, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 50],
        },
        // Galaxy A27
        galaxyA27: {
            // 显示名称
            name: "Galaxy A27",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 360,
            // 竖屏高度，单位为逻辑像素
            height: 780,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 竖屏安全区，上右下左
            portrait: [27, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 27],
        },
        // Galaxy Z Fold 8, folded
        fold8Closed: {
            // 显示名称
            name: "Galaxy Z Fold 8, folded",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 416,
            // 竖屏高度，单位为逻辑像素
            height: 657,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 8,
            // 竖屏安全区，上右下左
            portrait: [32, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 32],
        },
        // Galaxy Z Fold 8, open
        fold8Open: {
            // 显示名称
            name: "Galaxy Z Fold 8, open",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 1088,
            // 竖屏高度，单位为逻辑像素
            height: 821,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 9,
            // 竖屏安全区，上右下左
            portrait: [39, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 39],
        },
        // iPad mini (A20 Pro)
        ipadMiniA20Pro: {
            // 显示名称
            name: "iPad mini (A20 Pro)",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 756,
            // 竖屏高度，单位为逻辑像素
            height: 1158,
            // 屏幕外形
            shape: Shape.TABLET,
            // 圆角半径，单位为逻辑像素
            radius: 47,
            // 竖屏安全区，上右下左
            portrait: [24, 0, 20, 0],
            // 横屏安全区，上右下左
            landscape: [24, 0, 20, 0],
        },
        // Pixel 8 Pro
        pixel8Pro: {
            // 显示名称
            name: "Pixel 8 Pro",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 448,
            // 竖屏高度，单位为逻辑像素
            height: 997,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [28, 28, 11, 0],
            // 竖屏安全区，上右下左
            portrait: [50, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 50],
        },
        // Pixel 8a
        pixel8a: {
            // 显示名称
            name: "Pixel 8a",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 915,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [26, 26, 13, 0],
            // 竖屏安全区，上右下左
            portrait: [46, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 46],
        },
        // Pixel 9
        pixel9: {
            // 显示名称
            name: "Pixel 9",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 924,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [28, 28, 15, 0],
            // 竖屏安全区，上右下左
            portrait: [58, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 58],
        },
        // Pixel 9 Pro
        pixel9Pro: {
            // 显示名称
            name: "Pixel 9 Pro",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 427,
            // 竖屏高度，单位为逻辑像素
            height: 952,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [32, 32, 18, -0.5],
            // 竖屏安全区，上右下左
            portrait: [68, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 68],
        },
        // Pixel 9 Pro XL
        pixel9ProXL: {
            // 显示名称
            name: "Pixel 9 Pro XL",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 448,
            // 竖屏高度，单位为逻辑像素
            height: 997,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [32, 32, 17, 0],
            // 竖屏安全区，上右下左
            portrait: [66, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 66],
        },
        // Pixel 10
        pixel10: {
            // 显示名称
            name: "Pixel 10",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 924,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 32,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [28, 28, 15, 0],
            // 竖屏安全区，上右下左
            portrait: [58, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 58],
        },
        // iPad Pro 13″ · 通用边框
        ipadPro13: {
            // 显示名称
            name: "iPad Pro 13″ · 通用边框",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 1032,
            // 竖屏高度，单位为逻辑像素
            height: 1376,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Surface Pro 7 · 通用边框
        surfacePro7: {
            // 显示名称
            name: "Surface Pro 7 · 通用边框",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 912,
            // 竖屏高度，单位为逻辑像素
            height: 1368,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Surface Pro 10 · 通用边框
        surfacePro10: {
            // 显示名称
            name: "Surface Pro 10 · 通用边框",
            // 机型分组
            group: Group.TABLET,
            // 竖屏宽度，单位为逻辑像素
            width: 960,
            // 竖屏高度，单位为逻辑像素
            height: 1440,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Galaxy Z Fold6 · 折叠 · 通用边框
        fold6Closed: {
            // 显示名称
            name: "Galaxy Z Fold6 · 折叠 · 通用边框",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 968,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Galaxy Z Fold6 · 展开 · 通用边框
        fold6Open: {
            // 显示名称
            name: "Galaxy Z Fold6 · 展开 · 通用边框",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 744,
            // 竖屏高度，单位为逻辑像素
            height: 860,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Galaxy Z Fold5 · 折叠 · 通用边框
        fold5Closed: {
            // 显示名称
            name: "Galaxy Z Fold5 · 折叠 · 通用边框",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 344,
            // 竖屏高度，单位为逻辑像素
            height: 882,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Galaxy Z Fold5 · 展开 · 通用边框
        fold5Open: {
            // 显示名称
            name: "Galaxy Z Fold5 · 展开 · 通用边框",
            // 机型分组
            group: Group.GALAXY,
            // 竖屏宽度，单位为逻辑像素
            width: 690,
            // 竖屏高度，单位为逻辑像素
            height: 829,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Pixel 9 Pro Fold · 折叠 · 通用边框
        pixelFoldClosed: {
            // 显示名称
            name: "Pixel 9 Pro Fold · 折叠 · 通用边框",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 412,
            // 竖屏高度，单位为逻辑像素
            height: 922,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // Pixel 9 Pro Fold · 展开 · 通用边框
        pixelFoldOpen: {
            // 显示名称
            name: "Pixel 9 Pro Fold · 展开 · 通用边框",
            // 机型分组
            group: Group.PIXEL,
            // 竖屏宽度，单位为逻辑像素
            width: 836,
            // 竖屏高度，单位为逻辑像素
            height: 842,
            // 屏幕外形
            shape: Shape.GENERIC,
            // 圆角半径，单位为逻辑像素
            radius: 16,
        },
        // 旧款 Android
        oldAndroid: {
            // 显示名称
            name: "旧款 Android",
            // 机型分组
            group: Group.GENERIC,
            // 竖屏宽度，单位为逻辑像素
            width: 360,
            // 竖屏高度，单位为逻辑像素
            height: 640,
            // 屏幕外形
            shape: Shape.CLASSIC,
            // 圆角半径，单位为逻辑像素
            radius: 4,
            // 竖屏安全区，上右下左
            portrait: [24, 0, 0, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 0, 0],
        },
        // 超长屏 Android
        tall: {
            // 显示名称
            name: "超长屏 Android",
            // 机型分组
            group: Group.GENERIC,
            // 竖屏宽度，单位为逻辑像素
            width: 360,
            // 竖屏高度，单位为逻辑像素
            height: 880,
            // 屏幕外形
            shape: Shape.HOLE,
            // 圆角半径，单位为逻辑像素
            radius: 26,
            // 开孔宽高、顶部距离和中心偏移
            cutout: [18, 18, 8, 0],
            // 竖屏安全区，上右下左
            portrait: [34, 0, 24, 0],
            // 横屏安全区，上右下左
            landscape: [0, 0, 24, 34],
        },
    };
    // 机身参考尺寸
    DeviceDefine.FRAMES = {
        // Galaxy A15 机身
        drop: {
            // 机身宽度
            bw: 399,
            // 机身高度
            bh: 852,
            // 机身圆角半径
            br: 40,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 19.5,
            // 屏幕上边距
            sy: 17,
            // 屏幕圆角半径
            sr: 22,
            // 机身材质
            m: Material.GALAXY_A15,
            // 水滴开口宽高
            u: [44, 22],
            // 听筒纵坐标和宽高
            slit: [7, 55, 2],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 319, 244, 4, "#2c3550"],
                [Side.RIGHT, 270, 104, 6, "#4b5675"],
                [Side.RIGHT, 384, 62, 6, "#4b5675"],
            ],
        },
        // Pixel 8 机身
        hole: {
            // 机身宽度
            bw: 455,
            // 机身高度
            bh: 968,
            // 机身圆角半径
            br: 57,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 21.5,
            // 屏幕上边距
            sy: 25,
            // 屏幕圆角半径
            sr: 39.6,
            // 机身材质
            m: Material.DARK,
            // 挖孔中心与直径
            hole: [205.6, 25, 27.6],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 291, 63, 2.7],
                [Side.RIGHT, 437, 126, 2.7],
            ],
        },
        // Pixel 6 Pro 机身
        pixel6Pro: {
            // 机身宽度
            bw: 438,
            // 机身高度
            bh: 945,
            // 机身圆角半径
            br: 46,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 13,
            // 屏幕上边距
            sy: 26.5,
            // 屏幕圆角半径
            sr: 19,
            // 机身材质
            m: Material.PIXEL,
            // 挖孔中心与直径
            hole: [206, 20.6, 24],
            // 听筒纵坐标和宽高
            slit: [5.25, 80, 2.5],
            // 曲面标记
            curve: 1,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 277.5, 75, 3],
                [Side.RIGHT, 438, 144, 3],
            ],
        },
        // Pixel 5 机身
        pixel5: {
            // 机身宽度
            bw: 436,
            // 机身高度
            bh: 896,
            // 机身圆角半径
            br: 58,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 21.5,
            // 屏幕上边距
            sy: 21,
            // 屏幕圆角半径
            sr: 39,
            // 机身材质
            m: Material.MEDIUM,
            // 挖孔中心与直径
            hole: [29.5, 28, 28.4],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 246, 62, 1.5],
                [Side.RIGHT, 399, 124, 1.5],
            ],
        },
        // iPhone SE（第 3 代） 机身
        classic: {
            // 机身宽度
            bw: 431,
            // 机身高度
            bh: 887,
            // 机身圆角半径
            br: 65,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 28,
            // 屏幕上边距
            sy: 110,
            // 屏幕圆角半径
            sr: 0,
            // 机身材质
            m: Material.MEDIUM,
            // 听筒纵坐标和宽高
            slit: [59, 76, 8],
            // 摄像头中心与直径
            cam: [147, 58, 9],
            // 主屏键中心与直径
            home: [215.5, 828, 70],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 131, 36, 2.7],
                [Side.LEFT, 222, 68, 2.6],
                [Side.LEFT, 302, 68, 2.6],
                [Side.RIGHT, 222, 68, 2.6],
            ],
        },
        // iPhone 14 机身
        notch: {
            // 机身宽度
            bw: 432,
            // 机身高度
            bh: 886,
            // 机身圆角半径
            br: 68,
            // 边框厚度
            rim: 4,
            // 屏幕左边距
            sx: 21,
            // 屏幕上边距
            sy: 21,
            // 屏幕圆角半径
            sr: 47,
            // 机身材质
            m: Material.MEDIUM,
            // 听筒纵坐标和宽高
            slit: [3, 72, 2.5],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 193, 36, 3.6],
                [Side.LEFT, 274, 72, 2.7],
                [Side.LEFT, 360, 72, 2.7],
                [Side.RIGHT, 317, 111, 2.7],
            ],
            // 开口宽高、顶部距离、圆角和外扩量
            iosOpening: [162, 34, 0, 22, 5],
        },
        // iPhone 16 Pro Max 机身
        island: {
            // 机身宽度
            bw: 469,
            // 机身高度
            bh: 985,
            // 机身圆角半径
            br: 69,
            // 边框厚度
            rim: 6,
            // 屏幕左边距
            sx: 14.25,
            // 屏幕上边距
            sy: 14.25,
            // 屏幕圆角半径
            sr: 55,
            // 机身材质
            m: Material.TITANIUM,
            // 机身底色
            bg: "linear-gradient(135deg,#a9a49b,#6f6b64 30%,#c9c4ba 52%,#6f6b64 75%,#a39e95)",
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 205.5, 45, 3],
                [Side.LEFT, 291, 68, 3],
                [Side.LEFT, 377, 68, 3],
                [Side.RIGHT, 334.5, 103, 3],
                [Side.RIGHT, 674, 98, 0],
            ],
            // 开口宽高、顶部距离、圆角和外扩量
            iosOpening: [125, 37, 14, 18.5],
        },
        // Galaxy Z Fold7 · 折叠 机身
        fold7Closed: {
            // 机身宽度
            bw: 403,
            // 机身高度
            bh: 878,
            // 机身圆角半径
            br: 17,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 23,
            // 屏幕上边距
            sy: 19,
            // 屏幕圆角半径
            sr: 7,
            // 机身材质
            m: Material.SAMSUNG,
            // 挖孔中心与直径
            hole: [180, 21, 19],
            // 铰链标记
            hinge: 1,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 282, 105, 3.3],
                [Side.RIGHT, 403, 75, 1.7],
            ],
        },
        // Galaxy Z Fold7 · 展开 机身
        fold7Open: {
            // 机身宽度
            bw: 1037,
            // 机身高度
            bh: 1147,
            // 机身圆角半径
            br: 22,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 26.5,
            // 屏幕上边距
            sy: 27.5,
            // 屏幕圆角半径
            sr: 9,
            // 机身材质
            m: Material.SAMSUNG,
            // 挖孔中心与直径
            hole: [743, 27.5, 30],
            // 折痕横坐标
            crease: 492,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 369, 138, 4.3],
                [Side.RIGHT, 526, 98, 2.2],
            ],
        },
        // iPad mini 5 机身
        ipadMini5: {
            // 机身宽度
            bw: 857,
            // 机身高度
            bh: 1292,
            // 机身圆角半径
            br: 87,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 44.5,
            // 屏幕上边距
            sy: 134,
            // 屏幕圆角半径
            sr: 0,
            // 机身材质
            m: Material.ALUMINUM,
            // 摄像头中心与直径
            cam: [428.5, 71, 9],
            // 主屏键中心与直径
            home: [428.5, 1232, 67],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.TOP, 735, 65, 1.9],
                [Side.RIGHT, 152, 65, 1.9],
                [Side.RIGHT, 237, 65, 1.9],
            ],
        },
        // iPhone 17e 机身
        iphone17e: {
            // 机身宽度
            bw: 432,
            // 机身高度
            bh: 886,
            // 机身圆角半径
            br: 68.2,
            // 边框厚度
            rim: 6.3,
            // 屏幕左边距
            sx: 21,
            // 屏幕上边距
            sy: 21,
            // 屏幕圆角半径
            sr: 47.3,
            // 机身材质
            m: Material.MEDIUM,
            // 听筒纵坐标和宽高
            slit: [3, 72, 2.5],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 188.9, 45.5, 2.7],
                [Side.LEFT, 274.4, 71.5, 2.7],
                [Side.LEFT, 360.1, 71.5, 2.7],
                [Side.RIGHT, 317.2, 110.8, 2.7],
            ],
            // 开口宽高、顶部距离、圆角和外扩量
            iosOpening: [162, 34, 0, 22, 5],
        },
        // iPhone 17 机身
        iphone17: {
            // 机身宽度
            bw: 431.4,
            // 机身高度
            bh: 903.3,
            // 机身圆角半径
            br: 77,
            // 边框厚度
            rim: 6,
            // 屏幕左边距
            sx: 14.7,
            // 屏幕上边距
            sy: 14.7,
            // 屏幕圆角半径
            sr: 62.5,
            // 机身材质
            m: Material.ALUMINUM,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 205.8, 41.7, 2.7],
                [Side.LEFT, 291.2, 67.6, 2.7],
                [Side.LEFT, 376.9, 67.6, 2.7],
                [Side.RIGHT, 334, 106.9, 2.7],
                [Side.RIGHT, 592.9, 103.2, 0],
            ],
            // 开口宽高、顶部距离、圆角和外扩量
            iosOpening: [125.2, 36.7, 14, 18.35],
        },
        // iPhone 18 Pro Max 机身
        iphone18ProMax: {
            // 机身宽度
            bw: 470.9,
            // 机身高度
            bh: 987,
            // 机身圆角半径
            br: 78.3,
            // 边框厚度
            rim: 7.2,
            // 屏幕左边距
            sx: 15.5,
            // 屏幕上边距
            sy: 15.5,
            // 屏幕圆角半径
            sr: 62.7,
            // 机身材质
            m: Material.ALUMINUM,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.LEFT, 207, 41.7, 2.7],
                [Side.LEFT, 292.5, 67.6, 2.7],
                [Side.LEFT, 378.2, 67.6, 2.7],
                [Side.RIGHT, 335.3, 106.9, 2.7],
                [Side.RIGHT, 675.3, 103.3, 0],
            ],
            // 开口宽高、顶部距离、圆角和外扩量
            iosOpening: [94.7, 36.7, 14, 18.35],
        },
        // Pixel 11 机身
        pixel11: {
            // 机身宽度
            bw: 456,
            // 机身高度
            bh: 965.7,
            // 机身圆角半径
            br: 78,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 22.5,
            // 屏幕上边距
            sy: 21,
            // 屏幕圆角半径
            sr: 56,
            // 机身材质
            m: Material.DARK,
            // 挖孔中心与直径
            hole: [205.3, 33.9, 29.7],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 307.4, 75.4, 2],
                [Side.RIGHT, 456, 132.6, 2],
            ],
        },
        // Pixel 11 Pro 机身
        pixel11Pro: {
            // 机身宽度
            bw: 466.7,
            // 机身高度
            bh: 989.3,
            // 机身圆角半径
            br: 79.7,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 19.7,
            // 屏幕上边距
            sy: 20,
            // 屏幕圆角半径
            sr: 59.5,
            // 机身材质
            m: Material.ALUMINUM,
            // 挖孔中心与直径
            hole: [213.5, 34.3, 30.4],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 315.3, 77.3, 2],
                [Side.RIGHT, 467.3, 135.3, 2],
            ],
        },
        // Galaxy A27 机身
        galaxyA27: {
            // 机身宽度
            bw: 394.8,
            // 机身高度
            bh: 819.9,
            // 机身圆角半径
            br: 51,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 17.4,
            // 屏幕上边距
            sy: 17.3,
            // 屏幕圆角半径
            sr: 32,
            // 机身材质
            m: Material.SAMSUNG,
            // 挖孔中心与直径
            hole: [180, 18.5, 17],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 237.5, 277, 2.7],
                [Side.RIGHT, 179, 105, 4],
                [Side.RIGHT, 310, 69, 4],
            ],
        },
        // Galaxy Z Fold 8, folded 机身
        fold8Closed: {
            // 机身宽度
            bw: 460,
            // 机身高度
            bh: 696,
            // 机身圆角半径
            br: 17,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 24.4,
            // 屏幕上边距
            sy: 19,
            // 屏幕圆角半径
            sr: 8,
            // 机身材质
            m: Material.SAMSUNG,
            // 挖孔中心与直径
            hole: [208, 23, 18],
            // 铰链标记
            hinge: 1,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 135, 107, 3],
                [Side.RIGHT, 284, 73, 1.5],
            ],
        },
        // Galaxy Z Fold 8, open 机身
        fold8Open: {
            // 机身宽度
            bw: 1138.2,
            // 机身高度
            bh: 873.7,
            // 机身圆角半径
            br: 22,
            // 边框厚度
            rim: 2.5,
            // 屏幕左边距
            sx: 25,
            // 屏幕上边距
            sy: 26.1,
            // 屏幕圆角半径
            sr: 9,
            // 机身材质
            m: Material.SAMSUNG,
            // 挖孔中心与直径
            hole: [816, 27.5, 23],
            // 折痕横坐标
            crease: 544,
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.RIGHT, 167, 132, 3.5],
                [Side.RIGHT, 357, 92, 1.5],
            ],
        },
        // iPad (A16) 机身
        ipadA16: {
            // 机身宽度
            bw: 926.1,
            // 机身高度
            bh: 1286.4,
            // 机身圆角半径
            br: 78.6,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 53,
            // 屏幕上边距
            sy: 53.2,
            // 屏幕圆角半径
            sr: 25,
            // 机身材质
            m: Material.ALUMINUM,
            // 摄像头中心与直径
            cam: [899.1, 643.2, 18],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.TOP, 801, 88.3, 2],
                [Side.RIGHT, 143.6, 52, 2],
                [Side.RIGHT, 206, 52, 2],
            ],
        },
        // iPad mini (A20 Pro) 机身
        ipadMiniA20Pro: {
            // 机身宽度
            bw: 850.1,
            // 机身高度
            bh: 1252.1,
            // 机身圆角半径
            br: 92,
            // 边框厚度
            rim: 3,
            // 屏幕左边距
            sx: 47.1,
            // 屏幕上边距
            sy: 47.1,
            // 屏幕圆角半径
            sr: 47,
            // 机身材质
            m: Material.ALUMINUM,
            // 摄像头中心与直径
            cam: [826.4, 544.3, 16],
            // 按键边缘、中心、长度、凸起和可选颜色
            btn: [
                [Side.TOP, 697.6, 119.7, 2.6],
                [Side.TOP, 124.5, 63.8, 2.6],
                [Side.TOP, 201.8, 63.8, 2.6],
            ],
        },
    };
    // 金属渐变色
    DeviceDefine.METAL = {
        // dark 材质明暗过渡
        [Material.DARK]: ["#2a2c30", "#6e7176", "#202225"],
        // mid 材质明暗过渡
        [Material.MEDIUM]: ["#1c1d22", "#4d5058", "#17181c"],
        // alu 材质明暗过渡
        [Material.ALUMINUM]: ["#55585e", "#a7abb2", "#3b3e43"],
        // sam 材质明暗过渡
        [Material.SAMSUNG]: ["#2b2f38", "#5a6170", "#22262e"],
        // px 材质明暗过渡
        [Material.PIXEL]: ["#3b3d40", "#77797c", "#2a2b2d"],
        // a15 材质明暗过渡
        [Material.GALAXY_A15]: ["#1f2638", "#3a4560", "#1d2433"],
        // ti 材质明暗过渡
        [Material.TITANIUM]: ["#8d887f", "#c4bfb5", "#6f6b64"],
    };
    // 平台预设按机型标识索引，禁止按显示尺寸推测设备
    DeviceDefine.CAPSULES = {
        wechat: new Map(),
        douyin: new Map(),
    };
    /**
     * 按平台模拟器的边距和手机逻辑安全区估算缺失位置，不写回实测表
     * @param {string} id 当前机型标识
     * @param {boolean} wechat 微信平台
     * @param {boolean} landscape 是否横屏
     * @param {number} radius 当前屏幕圆角
     * @returns {number} 逻辑顶距
     */
    function estimateTop(id, wechat, landscape, radius) {
        const device = DeviceDefine.MODELS[id];
        const safeTop = device?.portrait?.[0] ?? 0;
        const profile = wechat ? CapsuleDefine.WECHAT_STYLE : CapsuleDefine.DOUYIN_STYLE;
        let top = wechat ? 12 : 10;
        if (!landscape) {
            if (wechat) {
                // 微信刘海机型沿用刘海安全高度，经典 iPhone 在状态栏下留出四个逻辑像素
                top = device?.shape === Shape.NOTCH ? safeTop : 10;
                if (device?.group === Group.IPHONE && device.shape === Shape.CLASSIC) {
                    top = safeTop + 4;
                }
            }
            else {
                // 抖音竖屏优先避开状态栏，缺少安全区时采用对应设备类别的参考值
                const tablet = device?.group === Group.TABLET || device?.name.startsWith("iPad");
                const desktop = device?.name.startsWith("Windows") || device?.name.startsWith("Mac ");
                top = desktop ? 10 : tablet ? 30 : (safeTop || 20) + 10;
            }
        }
        // 胶囊右上圆弧不能越过屏幕圆弧，仅修正估算位置
        const inset = Math.max(0, radius - profile.corner);
        const dx = Math.max(0, inset - profile.right);
        const minimum = inset - Math.sqrt(inset * inset - dx * dx);
        return Math.max(top, Math.ceil(minimum));
    }
    DeviceDefine.estimateTop = estimateTop;
    // 保留原机型及安全区，仅为缺失或基准尺寸不同的预设补充通用边框
    DeviceDefine.MODELS = buildModels();
    /**
     * 合并平台基准视口与手机菜单
     * @returns {Record<string, DeviceTypes.Device>} 菜单机型
     */
    function buildModels() {
        const models = { ...DeviceDefine.DEVICES };
        for (const platform of [CapsuleDefine.Platform.WECHAT, CapsuleDefine.Platform.DOUYIN]) {
            const wechat = platform === CapsuleDefine.Platform.WECHAT;
            const index = DeviceDefine.CAPSULES[platform];
            for (const row of wechat ? CapsuleDefine.WECHAT : CapsuleDefine.DOUYIN) {
                const [name, width, height] = row;
                let mapped = false;
                for (const [id, device] of Object.entries(DeviceDefine.DEVICES)) {
                    if (device.width === width && device.height === height
                        && (device.name.toLowerCase() === name.toLowerCase() || CapsuleDefine.ALIASES[id] === name)) {
                        index.set(id, row);
                        mapped = true;
                    }
                }
                if (!mapped) {
                    const id = platform + ":" + name;
                    models[id] = {
                        name: name + " · " + width + "×" + height,
                        group: wechat ? Group.WECHAT : Group.DOUYIN,
                        width: width,
                        height: height,
                        shape: Shape.GENERIC,
                        radius: 16,
                    };
                    index.set(id, row);
                }
            }
        }
        return models;
    }
})(DeviceDefine || (DeviceDefine = {}));
