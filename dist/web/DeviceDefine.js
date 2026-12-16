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
// Phone Sim 8071dd3 和 Chromium DevTools ce747ba 的设备数据
export var DeviceDefine;
(function (DeviceDefine) {
    // 按原有选择标识保存机型
    DeviceDefine.DEVICES = {
        // iPhone 6
        iphone6: { "name": "iPhone 6", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 6 Plus
        iphone6Plus: { "name": "iPhone 6 Plus", "group": "Apple iPhone", "width": 414, "height": 736, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 6s
        iphone6s: { "name": "iPhone 6s", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 6s Plus
        iphone6sPlus: { "name": "iPhone 6s Plus", "group": "Apple iPhone", "width": 414, "height": 736, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 7
        iphone7: { "name": "iPhone 7", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 7 Plus
        iphone7Plus: { "name": "iPhone 7 Plus", "group": "Apple iPhone", "width": 414, "height": 736, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 8
        iphone8: { "name": "iPhone 8", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone 8 Plus
        iphone8Plus: { "name": "iPhone 8 Plus", "group": "Apple iPhone", "width": 414, "height": 736, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone X
        iphoneX: { "name": "iPhone X", "group": "Apple iPhone", "width": 375, "height": 812, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone XR
        iphoneXR: { "name": "iPhone XR", "group": "Apple iPhone", "width": 414, "height": 896, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone XS
        iphoneXS: { "name": "iPhone XS", "group": "Apple iPhone", "width": 375, "height": 812, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone XS Max
        iphoneXSMax: { "name": "iPhone XS Max", "group": "Apple iPhone", "width": 414, "height": 896, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 11
        iphone11: { "name": "iPhone 11", "group": "Apple iPhone", "width": 414, "height": 896, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 11 Pro
        iphone11Pro: { "name": "iPhone 11 Pro", "group": "Apple iPhone", "width": 375, "height": 812, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 11 Pro Max
        iphone11ProMax: { "name": "iPhone 11 Pro Max", "group": "Apple iPhone", "width": 414, "height": 896, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 12 mini
        iphone12Mini: { "name": "iPhone 12 mini", "group": "Apple iPhone", "width": 375, "height": 812, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 12
        iphone12: { "name": "iPhone 12", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 12 Pro
        iphone12Pro: { "name": "iPhone 12 Pro", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 12 Pro Max
        iphone12ProMax: { "name": "iPhone 12 Pro Max", "group": "Apple iPhone", "width": 428, "height": 926, "shape": "notch", "radius": 47, "cutout": [209, 34, 0, 0], "portrait": [44, 0, 34, 0], "landscape": [0, 44, 21, 44] },
        // iPhone 13 mini
        iphone13Mini: { "name": "iPhone 13 mini", "group": "Apple iPhone", "width": 375, "height": 812, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 13
        iphone13: { "name": "iPhone 13", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 13 Pro
        iphone13Pro: { "name": "iPhone 13 Pro", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 13 Pro Max
        iphone13ProMax: { "name": "iPhone 13 Pro Max", "group": "Apple iPhone", "width": 428, "height": 926, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 14
        notch: { "name": "iPhone 14", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 14 Plus
        iphone14Plus: { "name": "iPhone 14 Plus", "group": "Apple iPhone", "width": 428, "height": 926, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 14 Pro
        iphone14Pro: { "name": "iPhone 14 Pro", "group": "Apple iPhone", "width": 393, "height": 852, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 14 Pro Max
        iphone14ProMax: { "name": "iPhone 14 Pro Max", "group": "Apple iPhone", "width": 430, "height": 932, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 15
        iphone15: { "name": "iPhone 15", "group": "Apple iPhone", "width": 393, "height": 852, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 15 Plus
        iphone15Plus: { "name": "iPhone 15 Plus", "group": "Apple iPhone", "width": 430, "height": 932, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 15 Pro
        iphone15Pro: { "name": "iPhone 15 Pro", "group": "Apple iPhone", "width": 393, "height": 852, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 15 Pro Max
        iphone15ProMax: { "name": "iPhone 15 Pro Max", "group": "Apple iPhone", "width": 430, "height": 932, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 16e
        iphone16e: { "name": "iPhone 16e", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 16
        iphone16: { "name": "iPhone 16", "group": "Apple iPhone", "width": 393, "height": 852, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 16 Plus
        iphone16Plus: { "name": "iPhone 16 Plus", "group": "Apple iPhone", "width": 430, "height": 932, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [59, 0, 34, 0], "landscape": [0, 59, 21, 59] },
        // iPhone 16 Pro
        iphone16Pro: { "name": "iPhone 16 Pro", "group": "Apple iPhone", "width": 402, "height": 874, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 16 Pro Max
        island: { "name": "iPhone 16 Pro Max", "group": "Apple iPhone", "width": 440, "height": 956, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 17e
        iphone17e: { "name": "iPhone 17e", "group": "Apple iPhone", "width": 390, "height": 844, "shape": "notch", "radius": 47, "cutout": [162, 34, 0, 0], "portrait": [47, 0, 34, 0], "landscape": [0, 47, 21, 47] },
        // iPhone 17
        iphone17: { "name": "iPhone 17", "group": "Apple iPhone", "width": 402, "height": 874, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 17 Pro
        iphone17Pro: { "name": "iPhone 17 Pro", "group": "Apple iPhone", "width": 402, "height": 874, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 17 Pro Max
        iphone17ProMax: { "name": "iPhone 17 Pro Max", "group": "Apple iPhone", "width": 440, "height": 956, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone Air
        iphoneAir: { "name": "iPhone Air", "group": "Apple iPhone", "width": 420, "height": 912, "shape": "island", "radius": 55, "cutout": [125, 37, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 18 Pro
        iphone18Pro: { "name": "iPhone 18 Pro", "group": "Apple iPhone", "width": 402, "height": 874, "shape": "island", "radius": 55, "cutout": [95, 30, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone 18 Pro Max
        iphone18ProMax: { "name": "iPhone 18 Pro Max", "group": "Apple iPhone", "width": 440, "height": 956, "shape": "island", "radius": 55, "cutout": [95, 30, 14, 0], "portrait": [62, 0, 34, 0], "landscape": [0, 62, 21, 62] },
        // iPhone Duo · 外屏
        iphoneDuoOuter: { "name": "iPhone Duo · 外屏", "group": "Apple iPhone", "width": 466, "height": 678, "shape": "island", "radius": 55, "cutout": [95, 30, 14, 0], "portrait": [54, 0, 34, 0], "landscape": [0, 54, 21, 54] },
        // iPhone Duo · 内屏
        iphoneDuoInner: { "name": "iPhone Duo · 内屏", "group": "Apple iPhone", "width": 669, "height": 951, "shape": "island", "radius": 55, "cutout": [95, 30, 14, 0], "portrait": [54, 0, 34, 0], "landscape": [0, 54, 21, 54] },
        // iPhone SE（第 1 代）
        iphoneSE1: { "name": "iPhone SE（第 1 代）", "group": "Apple iPhone", "width": 320, "height": 568, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone SE（第 2 代）
        iphoneSE2: { "name": "iPhone SE（第 2 代）", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // iPhone SE（第 3 代）
        classic: { "name": "iPhone SE（第 3 代）", "group": "Apple iPhone", "width": 375, "height": 667, "shape": "classic", "home": true, "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // Galaxy A15
        drop: { "name": "Galaxy A15", "group": "Samsung Galaxy", "width": 360, "height": 800, "shape": "drop", "radius": 22, "cutout": [44, 22, 0, 0], "portrait": [42, 0, 24, 0], "landscape": [0, 0, 24, 42] },
        // Galaxy Z Fold7 · 折叠
        fold7Closed: { "name": "Galaxy Z Fold7 · 折叠", "group": "Samsung Galaxy", "width": 360, "height": 840, "shape": "hole", "radius": 7, "cutout": [19, 19, 11.5, 0], "portrait": [40, 0, 24, 0], "landscape": [0, 0, 24, 40] },
        // Galaxy Z Fold7 · 展开
        fold7Open: { "name": "Galaxy Z Fold7 · 展开", "group": "Samsung Galaxy", "width": 984, "height": 1092, "shape": "hole", "radius": 9, "cutout": [30, 30, 12.5, 251], "portrait": [45, 0, 24, 0], "landscape": [0, 0, 24, 45] },
        // Pixel 5
        pixel5: { "name": "Pixel 5", "group": "Google Pixel", "width": 393, "height": 851, "shape": "hole", "radius": 39, "cutout": [28.4, 28.4, 13.8, -167], "portrait": [43, 0, 24, 0], "landscape": [0, 0, 24, 43] },
        // Pixel 6 Pro
        pixel6Pro: { "name": "Pixel 6 Pro", "group": "Google Pixel", "width": 412, "height": 892, "shape": "hole", "radius": 19, "cutout": [24, 24, 8.6, 0], "portrait": [36, 0, 24, 0], "landscape": [0, 0, 24, 36] },
        // Pixel 8
        hole: { "name": "Pixel 8", "group": "Google Pixel", "width": 412, "height": 915, "shape": "hole", "radius": 39.6, "cutout": [27.6, 27.6, 11.2, 0], "portrait": [42, 0, 24, 0], "landscape": [0, 0, 24, 42] },
        // iPad mini 5
        ipadMini5: { "name": "iPad mini 5", "group": "平板", "width": 768, "height": 1024, "shape": "classic", "radius": 0, "portrait": [20, 0, 0, 0], "landscape": [20, 0, 0, 0] },
        // iPad (A16)
        ipadA16: { "name": "iPad (A16)", "group": "平板", "width": 820, "height": 1180, "shape": "tablet", "radius": 25, "portrait": [24, 0, 20, 0], "landscape": [24, 0, 20, 0] },
        // 小型平板
        smallTablet: { "name": "小型平板", "group": "平板", "width": 600, "height": 960, "shape": "tablet", "radius": 18, "portrait": [24, 0, 20, 0], "landscape": [24, 0, 20, 0] },
        // Pixel 11
        pixel11: { "name": "Pixel 11", "group": "Google Pixel", "width": 412, "height": 924, "shape": "hole", "radius": 56, "portrait": [49, 0, 24, 0], "landscape": [0, 0, 24, 49] },
        // Pixel 11 Pro
        pixel11Pro: { "name": "Pixel 11 Pro", "group": "Google Pixel", "width": 427, "height": 952, "shape": "hole", "radius": 59.5, "portrait": [50, 0, 24, 0], "landscape": [0, 0, 24, 50] },
        // Galaxy A27
        galaxyA27: { "name": "Galaxy A27", "group": "Samsung Galaxy", "width": 360, "height": 780, "shape": "hole", "radius": 32, "portrait": [27, 0, 24, 0], "landscape": [0, 0, 24, 27] },
        // Galaxy Z Fold 8, folded
        fold8Closed: { "name": "Galaxy Z Fold 8, folded", "group": "Samsung Galaxy", "width": 416, "height": 657, "shape": "hole", "radius": 8, "portrait": [32, 0, 24, 0], "landscape": [0, 0, 24, 32] },
        // Galaxy Z Fold 8, open
        fold8Open: { "name": "Galaxy Z Fold 8, open", "group": "Samsung Galaxy", "width": 1088, "height": 821, "shape": "hole", "radius": 9, "portrait": [39, 0, 24, 0], "landscape": [0, 0, 24, 39] },
        // iPad mini (A20 Pro)
        ipadMiniA20Pro: { "name": "iPad mini (A20 Pro)", "group": "平板", "width": 756, "height": 1158, "shape": "tablet", "radius": 47, "portrait": [24, 0, 20, 0], "landscape": [24, 0, 20, 0] },
        // Pixel 8 Pro
        pixel8Pro: { "name": "Pixel 8 Pro", "group": "Google Pixel", "width": 448, "height": 997, "shape": "hole", "radius": 32, "cutout": [28, 28, 11, 0], "portrait": [50, 0, 24, 0], "landscape": [0, 0, 24, 50] },
        // Pixel 8a
        pixel8a: { "name": "Pixel 8a", "group": "Google Pixel", "width": 412, "height": 915, "shape": "hole", "radius": 32, "cutout": [26, 26, 13, 0], "portrait": [46, 0, 24, 0], "landscape": [0, 0, 24, 46] },
        // Pixel 9
        pixel9: { "name": "Pixel 9", "group": "Google Pixel", "width": 412, "height": 924, "shape": "hole", "radius": 32, "cutout": [28, 28, 15, 0], "portrait": [58, 0, 24, 0], "landscape": [0, 0, 24, 58] },
        // Pixel 9 Pro
        pixel9Pro: { "name": "Pixel 9 Pro", "group": "Google Pixel", "width": 427, "height": 952, "shape": "hole", "radius": 32, "cutout": [32, 32, 18, -0.5], "portrait": [68, 0, 24, 0], "landscape": [0, 0, 24, 68] },
        // Pixel 9 Pro XL
        pixel9ProXL: { "name": "Pixel 9 Pro XL", "group": "Google Pixel", "width": 448, "height": 997, "shape": "hole", "radius": 32, "cutout": [32, 32, 17, 0], "portrait": [66, 0, 24, 0], "landscape": [0, 0, 24, 66] },
        // Pixel 10
        pixel10: { "name": "Pixel 10", "group": "Google Pixel", "width": 412, "height": 924, "shape": "hole", "radius": 32, "cutout": [28, 28, 15, 0], "portrait": [58, 0, 24, 0], "landscape": [0, 0, 24, 58] },
        // iPad Pro 13″ · 通用边框
        ipadPro13: { "name": "iPad Pro 13″ · 通用边框", "group": "平板", "width": 1032, "height": 1376, "shape": "generic", "radius": 16 },
        // Surface Pro 7 · 通用边框
        surfacePro7: { "name": "Surface Pro 7 · 通用边框", "group": "平板", "width": 912, "height": 1368, "shape": "generic", "radius": 16 },
        // Surface Pro 10 · 通用边框
        surfacePro10: { "name": "Surface Pro 10 · 通用边框", "group": "平板", "width": 960, "height": 1440, "shape": "generic", "radius": 16 },
        // Galaxy Z Fold6 · 折叠 · 通用边框
        fold6Closed: { "name": "Galaxy Z Fold6 · 折叠 · 通用边框", "group": "Samsung Galaxy", "width": 412, "height": 968, "shape": "generic", "radius": 16 },
        // Galaxy Z Fold6 · 展开 · 通用边框
        fold6Open: { "name": "Galaxy Z Fold6 · 展开 · 通用边框", "group": "Samsung Galaxy", "width": 744, "height": 860, "shape": "generic", "radius": 16 },
        // Galaxy Z Fold5 · 折叠 · 通用边框
        fold5Closed: { "name": "Galaxy Z Fold5 · 折叠 · 通用边框", "group": "Samsung Galaxy", "width": 344, "height": 882, "shape": "generic", "radius": 16 },
        // Galaxy Z Fold5 · 展开 · 通用边框
        fold5Open: { "name": "Galaxy Z Fold5 · 展开 · 通用边框", "group": "Samsung Galaxy", "width": 690, "height": 829, "shape": "generic", "radius": 16 },
        // Pixel 9 Pro Fold · 折叠 · 通用边框
        pixelFoldClosed: { "name": "Pixel 9 Pro Fold · 折叠 · 通用边框", "group": "Google Pixel", "width": 412, "height": 922, "shape": "generic", "radius": 16 },
        // Pixel 9 Pro Fold · 展开 · 通用边框
        pixelFoldOpen: { "name": "Pixel 9 Pro Fold · 展开 · 通用边框", "group": "Google Pixel", "width": 836, "height": 842, "shape": "generic", "radius": 16 },
        // 旧款 Android
        oldAndroid: { "name": "旧款 Android", "group": "通用", "width": 360, "height": 640, "shape": "classic", "radius": 4, "portrait": [24, 0, 0, 0], "landscape": [0, 0, 0, 0] },
        // 超长屏 Android
        tall: { "name": "超长屏 Android", "group": "通用", "width": 360, "height": 880, "shape": "hole", "radius": 26, "cutout": [18, 18, 8, 0], "portrait": [34, 0, 24, 0], "landscape": [0, 0, 24, 34] },
    };
    // 机身参考尺寸
    DeviceDefine.FRAMES = {
        // Galaxy A15 机身
        drop: { "bw": 399, "bh": 852, "br": 40, "rim": 3, "sx": 19.5, "sy": 17, "sr": 22, "m": "a15", "u": [44, 22], "slit": [7, 55, 2], "btn": [["r", 319, 244, 4, "#2c3550"], ["r", 270, 104, 6, "#4b5675"], ["r", 384, 62, 6, "#4b5675"]] },
        // Pixel 8 机身
        hole: { "bw": 455, "bh": 968, "br": 57, "rim": 3, "sx": 21.5, "sy": 25, "sr": 39.6, "m": "dark", "hole": [205.6, 25, 27.6], "btn": [["r", 291, 63, 2.7], ["r", 437, 126, 2.7]] },
        // Pixel 6 Pro 机身
        pixel6Pro: { "bw": 438, "bh": 945, "br": 46, "rim": 2.5, "sx": 13, "sy": 26.5, "sr": 19, "m": "px", "hole": [206, 20.6, 24], "slit": [5.25, 80, 2.5], "curve": 1, "btn": [["r", 277.5, 75, 3], ["r", 438, 144, 3]] },
        // Pixel 5 机身
        pixel5: { "bw": 436, "bh": 896, "br": 58, "rim": 3, "sx": 21.5, "sy": 21, "sr": 39, "m": "mid", "hole": [29.5, 28, 28.4], "btn": [["r", 246, 62, 1.5], ["r", 399, 124, 1.5]] },
        // iPhone SE（第 3 代） 机身
        classic: { "bw": 431, "bh": 887, "br": 65, "rim": 3, "sx": 28, "sy": 110, "sr": 0, "m": "mid", "slit": [59, 76, 8], "cam": [147, 58, 9], "home": [215.5, 828, 70], "btn": [["l", 131, 36, 2.7], ["l", 222, 68, 2.6], ["l", 302, 68, 2.6], ["r", 222, 68, 2.6]] },
        // iPhone 14 机身
        notch: { "bw": 432, "bh": 886, "br": 68, "rim": 4, "sx": 21, "sy": 21, "sr": 47, "m": "mid", "slit": [3, 72, 2.5], "btn": [["l", 193, 36, 3.6], ["l", 274, 72, 2.7], ["l", 360, 72, 2.7], ["r", 317, 111, 2.7]], "iosOpening": [162, 34, 0, 22, 5] },
        // iPhone 16 Pro Max 机身
        island: { "bw": 469, "bh": 985, "br": 69, "rim": 6, "sx": 14.25, "sy": 14.25, "sr": 55, "m": "ti", "bg": "linear-gradient(135deg,#a9a49b,#6f6b64 30%,#c9c4ba 52%,#6f6b64 75%,#a39e95)", "btn": [["l", 205.5, 45, 3], ["l", 291, 68, 3], ["l", 377, 68, 3], ["r", 334.5, 103, 3], ["r", 674, 98, 0]], "iosOpening": [125, 37, 14, 18.5] },
        // Galaxy Z Fold7 · 折叠 机身
        fold7Closed: { "bw": 403, "bh": 878, "br": 17, "rim": 2.5, "sx": 23, "sy": 19, "sr": 7, "m": "sam", "hole": [180, 21, 19], "hinge": 1, "btn": [["r", 282, 105, 3.3], ["r", 403, 75, 1.7]] },
        // Galaxy Z Fold7 · 展开 机身
        fold7Open: { "bw": 1037, "bh": 1147, "br": 22, "rim": 2.5, "sx": 26.5, "sy": 27.5, "sr": 9, "m": "sam", "hole": [743, 27.5, 30], "crease": 492, "btn": [["r", 369, 138, 4.3], ["r", 526, 98, 2.2]] },
        // iPad mini 5 机身
        ipadMini5: { "bw": 857, "bh": 1292, "br": 87, "rim": 3, "sx": 44.5, "sy": 134, "sr": 0, "m": "alu", "cam": [428.5, 71, 9], "home": [428.5, 1232, 67], "btn": [["t", 767, 65, 1.9], ["r", 152, 65, 1.9], ["r", 237, 65, 1.9]] },
        // iPhone 17e 机身
        iphone17e: { "bw": 432, "bh": 886, "br": 68.2, "rim": 6.3, "sx": 21, "sy": 21, "sr": 47.3, "m": "mid", "slit": [3, 72, 2.5], "btn": [["l", 188.9, 45.5, 2.7], ["l", 274.4, 71.5, 2.7], ["l", 360.1, 71.5, 2.7], ["r", 317.2, 110.8, 2.7]], "iosOpening": [162, 34, 0, 22, 5] },
        // iPhone 17 机身
        iphone17: { "bw": 431.4, "bh": 903.3, "br": 77, "rim": 6, "sx": 14.7, "sy": 14.7, "sr": 62.5, "m": "alu", "btn": [["l", 205.8, 41.7, 2.7], ["l", 291.2, 67.6, 2.7], ["l", 376.9, 67.6, 2.7], ["r", 334, 106.9, 2.7], ["r", 592.9, 103.2, 0]], "iosOpening": [125.2, 36.7, 14, 18.35] },
        // iPhone 18 Pro Max 机身
        iphone18ProMax: { "bw": 470.9, "bh": 987, "br": 78.3, "rim": 7.2, "sx": 15.5, "sy": 15.5, "sr": 62.7, "m": "alu", "btn": [["l", 207, 41.7, 2.7], ["l", 292.5, 67.6, 2.7], ["l", 378.2, 67.6, 2.7], ["r", 335.3, 106.9, 2.7], ["r", 675.3, 103.3, 0]], "iosOpening": [94.7, 36.7, 14, 18.35] },
        // Pixel 11 机身
        pixel11: { "bw": 456, "bh": 965.7, "br": 78, "rim": 3, "sx": 22.5, "sy": 21, "sr": 56, "m": "dark", "hole": [205.3, 33.9, 29.7], "btn": [["r", 307.4, 75.4, 2], ["r", 456, 132.6, 2]] },
        // Pixel 11 Pro 机身
        pixel11Pro: { "bw": 466.7, "bh": 989.3, "br": 79.7, "rim": 3, "sx": 19.7, "sy": 20, "sr": 59.5, "m": "alu", "hole": [213.5, 34.3, 30.4], "btn": [["r", 315.3, 77.3, 2], ["r", 467.3, 135.3, 2]] },
        // Galaxy A27 机身
        galaxyA27: { "bw": 394.8, "bh": 819.9, "br": 51, "rim": 2.5, "sx": 17.4, "sy": 17.3, "sr": 32, "m": "sam", "hole": [180, 18.5, 17], "btn": [["r", 237.5, 277, 2.7], ["r", 179, 105, 4], ["r", 310, 69, 4]] },
        // Galaxy Z Fold 8, folded 机身
        fold8Closed: { "bw": 460, "bh": 696, "br": 17, "rim": 2.5, "sx": 24.4, "sy": 19, "sr": 8, "m": "sam", "hole": [208, 23, 18], "hinge": 1, "btn": [["r", 135, 107, 3], ["r", 284, 73, 1.5]] },
        // Galaxy Z Fold 8, open 机身
        fold8Open: { "bw": 1138.2, "bh": 873.7, "br": 22, "rim": 2.5, "sx": 25, "sy": 26.1, "sr": 9, "m": "sam", "hole": [816, 27.5, 23], "crease": 544, "btn": [["r", 167, 132, 3.5], ["r", 357, 92, 1.5]] },
        // iPad (A16) 机身
        ipadA16: { "bw": 926.1, "bh": 1286.4, "br": 78.6, "rim": 3, "sx": 53, "sy": 53.2, "sr": 25, "m": "alu", "cam": [899.1, 643.2, 18], "btn": [["t", 803.8, 88.3, 2], ["r", 143.6, 52, 2], ["r", 206, 52, 2]] },
        // iPad mini (A20 Pro) 机身
        ipadMiniA20Pro: { "bw": 850.1, "bh": 1252.1, "br": 92, "rim": 3, "sx": 47.1, "sy": 47.1, "sr": 47, "m": "alu", "cam": [826.4, 544.3, 16], "btn": [["t", 697.6, 119.7, 2.6], ["t", 124.5, 63.8, 2.6], ["t", 201.8, 63.8, 2.6]] },
    };
    // 金属渐变色
    DeviceDefine.METAL = {
        // dark 材质明暗过渡
        dark: ["#2a2c30", "#6e7176", "#202225"],
        // mid 材质明暗过渡
        mid: ["#1c1d22", "#4d5058", "#17181c"],
        // alu 材质明暗过渡
        alu: ["#55585e", "#a7abb2", "#3b3e43"],
        // sam 材质明暗过渡
        sam: ["#2b2f38", "#5a6170", "#22262e"],
        // px 材质明暗过渡
        px: ["#3b3d40", "#77797c", "#2a2b2d"],
        // a15 材质明暗过渡
        a15: ["#1f2638", "#3a4560", "#1d2433"],
        // ti 材质明暗过渡
        ti: ["#8d887f", "#c4bfb5", "#6f6b64"],
    };
})(DeviceDefine || (DeviceDefine = {}));
