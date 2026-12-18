[![Version](https://img.shields.io/github/v/tag/ougato/cocos-plugin-preview-phone?label=version&sort=semver)](https://github.com/ougato/cocos-plugin-preview-phone/tags)
[![License](https://img.shields.io/github/license/ougato/cocos-plugin-preview-phone)](LICENSE)
[![Cocos Creator](https://img.shields.io/badge/Cocos_Creator-2.4%20%7C%203.8-007ACC)](#版本支持)
[![Stars](https://img.shields.io/github/stars/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/stargazers)
[![Forks](https://img.shields.io/github/forks/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/forks)
[![Issues](https://img.shields.io/github/issues/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/issues)

# 手机预览

## 功能简介

在 Cocos Creator 浏览器预览中切换手机和平板机型，直接检查横竖屏布局、刘海遮挡和安全区，无需重新运行游戏

## 支持范围

### 版本支持

- 2.4.13
- 2.4.14
- 2.4.15
- 3.8.0
- 3.8.1
- 3.8.2
- 3.8.3
- 3.8.4
- 3.8.5
- 3.8.6
- 3.8.7
- 3.8.8

### 支持类型

| 类型 | 预览效果 |
| --- | --- |
| 预设机型 | 80 个视口，覆盖手机、折叠屏和平板 |
| 安全区 | 有参考数据的机型可显示安全边界 |
| 自定义尺寸 | 宽高各支持 160 至 4096 像素，使用通用边框 |

## 安装步骤

将发布包解压到对应目录，确保目录内直接包含 package.json。也可在项目根目录执行对应命令

- Creator 2.4 · packages/preview-phone

    ```sh
    git submodule add -b master https://github.com/ougato/cocos-plugin-preview-phone.git packages/preview-phone
    ```

- Creator 3.8 · extensions/preview-phone

    ```sh
    git submodule add -b master https://github.com/ougato/cocos-plugin-preview-phone.git extensions/preview-phone
    ```

> **安装完成后，重启 Cocos Creator 界面**

## 版本管理

以下命令以 Creator 3.8 为例，Creator 2.4 将 extensions 替换为 packages

- 更新到最新稳定版

    ```sh
    git submodule update --remote -- extensions/preview-phone
    ```

- 切换到指定版本，例如 `v1.1.0`

    ```sh
    git -C extensions/preview-phone fetch --tags
    git -C extensions/preview-phone switch --detach v1.1.0
    ```

- 提交子模块指针后，团队成员拉取项目并执行以下命令同步插件

    ```sh
    git submodule update --init -- extensions/preview-phone
    ```

## 使用方法

1. 在 Creator 中选择浏览器预览，运行当前场景
2. 在顶部工具栏将「普通模式」切换为「手机模式」，选择机型或输入自定义宽高
3. 点击旋转按钮检查横竖屏布局，点击安全区按钮查看边界，灰色表示该机型没有安全区数据
4. 切回「普通模式」恢复原生视口。浏览器允许本地存储时，刷新后沿用上次选择

## 项目依赖

使用 Creator 原生浏览器预览工具栏。2.4 使用内置预览服务，3.8 使用默认模板或保留原生控件的 index.ejs

## 验证步骤

选择「手机模式」并切换到 iPhone 14，确认画面显示在机身内。旋转后画面应横向显示，刷新后仍选中该机型

## 常见问题

- **为什么显示尺寸比预设小？** 窗口空间不足时会等比缩小机身，放大浏览器窗口即可。外框和安全区为示意，实际遮挡以真机为准
- **构建后还能看到工具栏吗？** 工具栏只在 Creator 浏览器预览中显示

## 授权说明

[MIT 许可证](LICENSE)

- 机身设计参考
    - [Phone Sim](https://github.com/kandelucky/phone-sim/tree/8071dd3) · [MIT 许可证](docs/phone-sim.LICENSE)
- 设备数据参考
    - [Chromium DevTools](https://github.com/ChromeDevTools/devtools-frontend/blob/ce747ba6d7667475f703f39092a85faa18c7ecac/front_end/models/emulation/EmulatedDevices.ts) · [BSD 3-Clause 许可证](docs/chromium.LICENSE)
