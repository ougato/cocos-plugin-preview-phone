"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneDefine = void 0;
// 可安全迁移的已发布文件摘要
var PhoneDefine;
(function (PhoneDefine) {
    // 1.0.5 和 1.0.6 的异步入口及自动启动模块
    PhoneDefine.PREVIOUS_HASHES = {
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
    PhoneDefine.TOOLBAR_HASHES = {
        // 1.0.7 原生标签回填前的工具栏
        "Toolbar.js": "ff5e6647d9342cd79a4d34eeebc650dce9050c47ff815b23b1a25d125cecf12b",
        // 仅保护工具栏的入口
        "entry.ejs": "447fa830df89797233a388e9ec1019456a1c5f42a2d6edd4f1723da603854056",
        // 等待引擎后才显示机身的模块
        "Preview.js": "ecd566837058a114a1185eb03f3893a6a2bbc0ed312225a0e968ebc523089c3c",
    };
    // 仅在生成目录标记匹配时校验
    PhoneDefine.GENERATED_HASHES = {
        // 模块化前的单文件入口
        "preview.js": "c4f43ca765821a9e10a172a4fb144f5ebdf6725d82802930619c727600c8aeb9",
        // 归一化进程号后的模板脚本
        "entry.ejs": "3ea46bf85d4b9f92e9d45cf98ad59abd3700f4ce955b9f2cad65098d9d03d5cd",
    };
})(PhoneDefine || (exports.PhoneDefine = PhoneDefine = {}));
