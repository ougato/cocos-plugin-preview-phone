// 2026-12-18 模拟器实测，方向由配置决定，折叠屏默认宽度可能大于高度
export var CapsuleDefine;
(function (CapsuleDefine) {
    // 平台标识与已有浏览器设置一致
    let Platform;
    (function (Platform) {
        // 微信小游戏
        Platform["WECHAT"] = "wechat";
        // 抖音小游戏
        Platform["DOUYIN"] = "douyin";
        // 手工标定
        Platform["CUSTOM"] = "custom";
    })(Platform = CapsuleDefine.Platform || (CapsuleDefine.Platform = {}));
    // 微信 2.02.2612010 内置机型
    CapsuleDefine.WECHAT = [
        ["iPhone 12/13 mini", 375, 812, 44, 12],
        ["iPhone 12/13 (Pro)", 390, 844, 44, 12],
        ["iPhone 12/13 Pro Max", 428, 926, 44, 12],
        ["iPhone 14/15 Pro Max", 430, 932, 10, 12],
        ["iPhone 16", 393, 852, 10, 12],
        ["iPhone 17", 402, 874, 10, 12],
        ["Pixel 9", 412, 923, 10, 12],
        ["Pixel 9 Pro", 410, 914, 10, 12],
        ["Windows", 480, 800, 10, 12],
        ["Mac 13-inch and below", 375, 667, 10, 12],
        ["Mac 15-inch", 375, 736, 10, 12],
        ["Mac 21-inch and above", 414, 896, 10, 12],
        ["iPad mini 6/7", 744, 1133, 10, 12],
        ["iPad (10th)/Air 11", 820, 1180, 10, 12],
        ["iPad Pro 11 (M4)", 834, 1210, 10, 12],
        ["iPad Pro 13 (M4)", 1032, 1376, 10, 12],
        ["iPhone Duo 外", 466, 678, 10, 12],
        ["iPhone Duo 内", 669, 951, 10, 12],
        ["HUAWEI Mate 80", 366, 809, 10, 12],
        ["HUAWEI Mate 70 Pro", 376, 809, 10, 12],
        ["HUAWEI Pura 80 Pro", 365, 814, 10, 12],
        ["HUAWEI nova 13", 361, 804, 10, 12],
        ["HUAWEI nova 14 Ultra", 363, 817, 10, 12],
        ["HUAWEI Pocket 2", 364, 861, 10, 12],
        ["HUAWEI Pura X内", 440, 707, 10, 12],
        ["HUAWEI Pura X外", 327, 327, 10, 12],
        ["HUAWEI Pura X Max内", 940, 665, 10, 12],
        ["HUAWEI Pura X Max外", 460, 672, 10, 12],
        ["HUAWEI Mate X6内", 717, 781, 10, 12],
        ["HUAWEI Mate X6外", 346, 781, 10, 12],
    ];
    // 抖音 4.5.7 内置机型
    CapsuleDefine.DOUYIN = [
        ["iPhone SE 2", 375, 667, 30, 10],
        ["iPhone SE 3", 375, 667, 30, 10],
        ["iPhone 6", 375, 667, 30, 10],
        ["iPhone 6 Plus", 414, 736, 30, 10],
        ["iPhone 6s", 375, 667, 30, 10],
        ["iPhone 6s Plus", 414, 736, 30, 10],
        ["iPhone 7", 375, 667, 30, 10],
        ["iPhone 7 Plus", 414, 736, 30, 10],
        ["iPhone 8", 375, 667, 30, 10],
        ["iPhone 8 Plus", 414, 736, 30, 10],
        ["iPhone X", 375, 812, 54, 10],
        ["iPhone XR", 414, 896, 58, 10],
        ["iPhone XS", 375, 812, 54, 10],
        ["iPhone XS Max", 414, 896, 54, 10],
        ["iPhone 11", 414, 896, 58, 10],
        ["iPhone 11 Pro", 375, 812, 54, 10],
        ["iPhone 11 Pro Max", 414, 896, 54, 10],
        ["iPhone 12", 390, 844, 57, 10],
        ["iPhone 12 Mini", 375, 812, 60, 10],
        ["iPhone 12 Pro", 390, 844, 57, 10],
        ["iPhone 12 Pro Max", 428, 926, 57, 10],
        ["iPhone 13", 390, 844, 57, 10],
        ["iPhone 13 mini", 375, 812, 60, 10],
        ["iPhone 13 Pro", 390, 844, 57, 10],
        ["iPhone 13 Pro Max", 428, 926, 57, 10],
        ["iPhone 14", 390, 844, 57, 10],
        ["iPhone 14 Plus", 428, 926, 57, 10],
        ["iPhone 14 Pro", 393, 852, 69, 10],
        ["iPhone 14 Pro Max", 430, 932, 69, 10],
        ["iPhone 15", 393, 852, 69, 10],
        ["iPhone 15 Plus", 430, 932, 69, 10],
        ["iPhone 15 Pro", 393, 852, 69, 10],
        ["iPhone 15 Pro Max", 430, 932, 69, 10],
        ["iPhone 16", 393, 852, 69, 10],
        ["iPhone 16 Pro", 402, 874, 69, 10],
        ["iPhone 16 Pro Max", 440, 956, 69, 10],
        ["iPad", 768, 1108, 30, 10],
        ["iPad Pro 10.5-inch", 834, 1112, 30, 10],
        ["iPad Pro 12.9-inch", 1024, 1366, 30, 10],
        ["Nexus 5", 360, 640, 30, 10],
        ["Nexus 5x", 411, 731, 30, 10],
        ["Nexus 6", 412, 732, 30, 10],
        ["Nexus 7", 600, 960, 30, 10],
        ["Mate 30", 360, 780, 45, 10],
        ["Mate 40 Pro", 384, 792, 50, 10],
        ["Mate 60 (Android)", 405, 887, 50, 10],
        ["Honor 50", 360, 780, 44, 10],
        ["OPPO A58", 360, 806, 54, 10],
        ["OPPO Reno12", 360, 804, 54, 10],
        ["vivo X200", 420, 933, 54, 10],
        ["S19", 420, 933, 54, 10],
        ["Xiaomi 15", 400, 890, 54, 10],
        ["Redmi K70 Pro", 480, 1066, 54, 10],
        ["Windows", 380, 675, 10, 10],
        ["Mate 60 (HarmonyOS)", 406, 887, 50, 10],
    ];
    // 微信固定边距与尺寸
    CapsuleDefine.WECHAT_STYLE = {
        corner: 16,
        width: 88,
        right: 10,
    };
    // 抖音固定边距与尺寸
    CapsuleDefine.DOUYIN_STYLE = {
        corner: 11,
        width: 80,
        right: 8,
    };
    // 两个平台分别绘制，避免字体和系统缩放影响字号
    CapsuleDefine.DARK = `
        <svg viewBox="0 0 88 32" preserveAspectRatio="none" fill="white" aria-hidden="true">
            <rect width="88" height="32" rx="16" fill="black" fill-opacity=".6"/>
            <rect x=".5" y=".5" width="87" height="31" rx="15.5" fill="none" stroke="white" stroke-opacity=".22"/>
            <circle cx="13" cy="16.5" r="2.3"/><circle cx="21.5" cy="16.5" r="3.4"/><circle cx="30" cy="16.5" r="2.3"/>
            <rect x="44" y="7" width="1" height="18" opacity=".25"/>
            <circle cx="65.5" cy="16.5" r="7.5" fill="none" stroke="white" stroke-width="2"/>
            <circle cx="65.5" cy="16.5" r="3.1"/>
        </svg>`;
    // 抖音图标轴线高于胶囊中心
    CapsuleDefine.LIGHT = `
        <svg viewBox="0 0 80 32" preserveAspectRatio="none" fill="#141414" aria-hidden="true">
            <rect width="80" height="32" rx="11" fill="white" fill-opacity=".5"/>
            <rect x=".5" y=".5" width="79" height="31" rx="10.5" fill="none" stroke="black" stroke-opacity=".15"/>
            <circle cx="14" cy="14" r="1.6"/><circle cx="20.5" cy="14" r="1.6"/><circle cx="27" cy="14" r="1.6"/>
            <rect x="40" y="5" width="1" height="22" opacity=".18"/>
            <circle cx="59" cy="14" r="7" fill="none" stroke="#141414" stroke-width="2"/>
            <circle cx="59" cy="14" r="3"/>
        </svg>`;
    // 胶囊位置以未缩放的手机屏幕为基准
    CapsuleDefine.HEIGHT = 32;
    // 独立于旧插件保存，避免旧版机型覆盖手机选择
    CapsuleDefine.STORAGE = "preview-phone:capsule";
    // 只有经确认的同型号别名可以共享模拟器数据
    CapsuleDefine.ALIASES = {
        iphone12Mini: "iPhone 12/13 mini",
        iphone13Mini: "iPhone 12/13 mini",
        iphone12: "iPhone 12/13 (Pro)",
        iphone12Pro: "iPhone 12/13 (Pro)",
        iphone13: "iPhone 12/13 (Pro)",
        iphone13Pro: "iPhone 12/13 (Pro)",
        iphone12ProMax: "iPhone 12/13 Pro Max",
        iphone13ProMax: "iPhone 12/13 Pro Max",
        iphone14ProMax: "iPhone 14/15 Pro Max",
        iphone15ProMax: "iPhone 14/15 Pro Max",
        iphoneDuoOuter: "iPhone Duo 外",
        iphoneDuoInner: "iPhone Duo 内",
        iphoneSE2: "iPhone SE 2",
        classic: "iPhone SE 3",
    };
})(CapsuleDefine || (CapsuleDefine = {}));
