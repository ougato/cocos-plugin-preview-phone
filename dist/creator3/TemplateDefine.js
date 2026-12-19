"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateDefine = void 0;
const PhoneDefine_js_1 = require("../shared/PhoneDefine.js");
// 仅用于 Creator 3.x 预览模板的归属检查与版本迁移
var TemplateDefine;
(function (TemplateDefine) {
    // 模板使用当前插件注册名
    const NAME = PhoneDefine_js_1.PhoneDefine.NAME;
    // 1.2.4 的入口及浏览器模块归属摘要
    TemplateDefine.FIRST_PAINT_RELEASE_HASHES = {
        // 入口归属摘要
        "entry.ejs": "f3e4f912ff9579369ba1ec719b3205d02bdcdde53fde62320b2bcf2070590bba",
        // 浏览器样式归属摘要
        "WebDefine.js": "ac57b50340ad61c44efed95c899a80c0d3f89dad0984e32f317d7fd07ed02e4f",
        // 浏览器预览模块归属摘要
        "Preview.js": "8d9b6263e02d41d1cf9fb92cc40ade15d077ea4c27a413436b10010ca2a7c825",
    };
    // 1.2.4 与首绘修复的已知入口摘要
    TemplateDefine.BEFORE_BOOST_ENTRY_HASHES = [
        TemplateDefine.FIRST_PAINT_RELEASE_HASHES["entry.ejs"],
        "8e92803bbfdf7e6e396ce567770f1930658e4e080edb94695fb40ef1f8bbde56",
        "497530d726a8f86c65af78079907425264254a0de72747fe221aaae230a26741",
        "25640074ef57e6489d571069c6dd8215ff4af907cfc6758a11431fbab8627837",
        "f548633ddf4952bd47bf8f5b5b9688e7653173adfc9f440b258498f2df7b288d",
    ];
    // 首绘修复期间生成的浏览器模块摘要
    TemplateDefine.BEFORE_BOOST_MODULE_HASHES = {
        // 浏览器预览模块
        "Preview.js": "371595734b6fd6a3e5a1e81646b408ff30bfcd60c5283568b6cb753691ca7185",
        // 浏览器样式
        "WebDefine.js": "bc09aa84de462228f0f85e98a348cb3aa80d9cadad94029fd1bcf3d222e3111f",
    };
    // 首绘验收产物的浏览器模块摘要
    TemplateDefine.FIRST_PAINT_VERIFIED_HASHES = {
        // 浏览器预览模块
        "Preview.js": "4773ef3121a36c3086cf00c30e12d6ebb05f409fe5620e4fc39ea4fc6142e609",
        // 浏览器样式
        "WebDefine.js": "c9e6d89b7d228d8ad9aac5888499d41cc899713098cb2c81228c75982f798d0a",
    };
    // 1.2.3 的 WebDefine.js 归属摘要
    TemplateDefine.STARTUP_STYLE_RELEASE_HASH = "a689e7964234045771322ea4e81cdfd866dc2f17e00d8341bacf2bcbe90eb463";
    // 1.2.3 的入口归属摘要
    TemplateDefine.STARTUP_RELEASE_HASH = "f90f9ad67b36d8db95b798537bb173cfb9c4989551d021836bbb065a5456f875";
    // 1.2.3 的 Preview.js 归属摘要
    TemplateDefine.NORMAL_VIEWPORT_RELEASE_HASH = "7bb8c920a776024277be843fef0e8223fa0abc8a123924d5cb9c27980dd7939b";
    // 1.2.2 的 Preview.js 归属摘要
    TemplateDefine.VIEWPORT_RELEASE_HASH = "20cad17c27ff6c00661b6fca7688355d912dd74b008e8744014adee995f37828";
    // 1.2.1 已发布的浏览器模块
    TemplateDefine.MENU_RELEASE_HASHES = {
        // 1.2.1 的 Preview.js 归属摘要
        "Preview.js": "92ad284f579ebbe7dafc36f44d86cb4b8c902d46e3722b110e77b7bb4df8e4c3",
        // 1.2.1 的 WebDefine.js 归属摘要
        "WebDefine.js": "71adc5d7d8ad371362b2353ece0619ab46b3899d3d717b61c7a20ff5c4e9af68",
    };
    // 1.2.0 与本版内容不同的浏览器模块
    TemplateDefine.CAPSULE_RELEASE_HASHES = {
        "CapsuleDefine.js": "29e65ee332d02abf3cacc68eaa03703d8e4e175cca69473a9abec22e20ad631d",
        "Toolbar.js": "6847fcb9978eae91b35c2795bad19146f288778a95f2c1bf6873334b158c128d",
        "WebDefine.js": "4d4c5ccee321516d05ba62144fcf49d71851ddf2d7185d49f863f6960f554c40",
    };
    // 由 Creator 默认模板生成的文件标记
    TemplateDefine.GENERATED = "<%# Creator preview extensions %>";
    // 项目统一分发器标记
    TemplateDefine.DISPATCHER = "<%# creator-preview-entries-v1 %>";
    // 扩展存在时才渲染当前进程的入口
    TemplateDefine.HOOK = `<% try { include("../extensions/${NAME}/package.json"); %><%- include("./${NAME}/entry.ejs") %><% } catch {} %>`;
    // 仅允许移动或删除本扩展拥有的片段
    TemplateDefine.OWNED = `\n        <%# ${NAME}:begin %>${TemplateDefine.HOOK}<%# ${NAME}:end %>`;
    // 统一分发器较晚执行时，在 head 中插入本插件的入口
    TemplateDefine.GUARD_OWNED = `\n        <%# ${NAME}:guard-begin %><% try { include("../extensions/${NAME}/package.json"); %>`
        + `<%- include("./${NAME}/entry.ejs", { previewPhoneGuardOnly: true }) %><% } catch {} %><%# ${NAME}:guard-end %>`;
    // 1.1.2 合并胶囊前的完整浏览器模块
    TemplateDefine.PHONE_HASHES = {
        "DeviceDefine.js": "cf0d42757032dc4405282ecd7bb25c529ebca709123cd3d26461f628cdf377be",
        "Frame.js": "321b5beae50a84e2e29abfdec8583022cd88ddb44afb9b9901fee775baa83809",
        "Preview.js": "5cfc84cf28c784c619cd989239f27353fba9e94e69cc858f011efc72c8ca0110",
        "Toolbar.js": "6752c64544ecf67b4eb5a86937e3bb630b4a549c46be1a0fc7b2995cd20e76b7",
        "WebDefine.js": "ffc70f30c77d414ff69b7393e9341425d233becfd396b977490985d757177c95",
    };
    // 1.0.10 已发布的浏览器模块
    TemplateDefine.STABLE_HASHES = {
        // 1.0.10 入口归属摘要
        "entry.ejs": "12b0f34ffbaa1a6e8d1d15c6309e08283ee90841952e15c8ab271b6bcfc99ca6",
        // DeviceDefine.js 归属摘要
        "DeviceDefine.js": "a7be6cbbb38e06b364195639c1e70073bfc0072ca23adbd9fee092a09d6b3532",
        // Frame.js 归属摘要
        "Frame.js": "ce74496b2f018e4a615e953466066bdd6670561001824af512d3850a400d14c2",
        // Preview.js 归属摘要
        "Preview.js": "c991b26d0120f18adab9672b3b9bbc6ceb425c82187bb04b74239aa4388553b8",
        // Toolbar.js 归属摘要
        "Toolbar.js": "8c601921152e42aa2f62a77deba8fbf25ad3bee23564dbcd5237598ec33846c2",
        // WebDefine.js 归属摘要
        "WebDefine.js": "afbcbce358190c0d3dbd6d50d158269986d0226cf2e13d5313e25bd516783df6",
    };
    // 1.0.8 已发布的入口与浏览器模块，升级时仅接管内容匹配的文件
    TemplateDefine.RELEASE_HASHES = {
        // entry.ejs 归属摘要
        "entry.ejs": "585b96a8d2095e5b37df0b5ce3db735df098b5f5c85791dca79edd0bb847dc64",
        // DeviceDefine.js 归属摘要
        "DeviceDefine.js": "b464044bec4be38f6302cfc643060b452b0d8d89fd3dd37dcc6a1b7243b2bdc0",
        // Frame.js 归属摘要
        "Frame.js": "d35e8a9dd50daa833224f9f044351a75cfb97b1166b2fb6f7ecadf89f325207e",
        // Preview.js 归属摘要
        "Preview.js": "ac560af3416528a97d8803c5592a0a26e95cfa43613cf5470b1e115b413a6dfe",
        // Toolbar.js 归属摘要
        "Toolbar.js": "0ea1406ba6dae7a2d7e7076e40129f8a35144637bce1fd51184b8dbed250734a",
        // WebDefine.js 归属摘要
        "WebDefine.js": "08ffc595c050de3ff87c8afaa5d0e6d1143f189ffdf4cff23070caabb654a2e6",
    };
    // 1.0.5 和 1.0.6 的异步入口及自动启动模块
    TemplateDefine.PREVIOUS_HASHES = {
        // 归一化进程号后的入口
        "entry.ejs": "e50bf90c40c7b465f3968e135f821f0db0e8237276ea6673def54019d964a823",
        // 引擎就绪前使用机型尺寸之前的样式
        "WebDefine.js": "846c1c3b89a7a7a331dd72db59c1a111df438ad7fc78f9901632eb11b635273e",
        // 机型列表改为离线组装前的工具栏
        "Toolbar.js": "a39259db501540588e144cb5b1f3dd2ebe7b1249bf43a38883eca9f27285fc1d",
        // 页面生命周期改由入口持有前的模块
        "Preview.js": "0b66be725b4d54358d230b245f6ce4eff92126531169d4d609f61b482b2f7cec",
    };
    // 已用于测试项目及 1.0.7 的首帧模块
    TemplateDefine.TOOLBAR_HASHES = {
        // 1.0.7 原生标签回填前的工具栏
        "Toolbar.js": "ff5e6647d9342cd79a4d34eeebc650dce9050c47ff815b23b1a25d125cecf12b",
        // 仅保护工具栏的入口
        "entry.ejs": "447fa830df89797233a388e9ec1019456a1c5f42a2d6edd4f1723da603854056",
        // 等待引擎后才显示机身的模块
        "Preview.js": "ecd566837058a114a1185eb03f3893a6a2bbc0ed312225a0e968ebc523089c3c",
    };
    // 仅在生成目录标记匹配时校验
    TemplateDefine.GENERATED_HASHES = {
        // 模块化前的单文件入口
        "preview.js": "c4f43ca765821a9e10a172a4fb144f5ebdf6725d82802930619c727600c8aeb9",
        // 归一化进程号后的模板脚本
        "entry.ejs": "3ea46bf85d4b9f92e9d45cf98ad59abd3700f4ce955b9f2cad65098d9d03d5cd",
    };
})(TemplateDefine || (exports.TemplateDefine = TemplateDefine = {}));
