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
| 预设机型 | [80 个视口](#机型清单)，折叠与展开分别计数 |
| 安全区 | 有参考数据的机型可显示安全边界 |
| 自定义尺寸 | 宽高各支持 160 至 4096 像素，使用通用边框 |

### 机型清单

| 系列 | 视口数 | 型号 |
| --- | ---: | --- |
| iPhone 6–8 | 8 | 6、6 Plus、6s、6s Plus<br>7、7 Plus、8、8 Plus |
| iPhone X、11 | 7 | X、XR、XS、XS Max<br>11、11 Pro、11 Pro Max |
| iPhone 12、13 | 8 | 12 mini、12、12 Pro、12 Pro Max<br>13 mini、13、13 Pro、13 Pro Max |
| iPhone 14–16 | 13 | 14、14 Plus、14 Pro、14 Pro Max<br>15、15 Plus、15 Pro、15 Pro Max<br>16e、16、16 Plus、16 Pro、16 Pro Max |
| iPhone 17、18、Air | 7 | 17e、17、17 Pro、17 Pro Max<br>18 Pro、18 Pro Max<br>Air |
| iPhone Duo、SE | 5 | Duo 外屏、Duo 内屏<br>SE 第 1 代、SE 第 2 代、SE 第 3 代 |
| Google Pixel | 13 | 5、6 Pro、8、8 Pro、8a<br>9、9 Pro、9 Pro XL<br>9 Pro Fold 折叠、9 Pro Fold 展开<br>10、11、11 Pro |
| Samsung Galaxy | 10 | A15、A27<br>Z Fold5 折叠、Z Fold5 展开<br>Z Fold6 折叠、Z Fold6 展开<br>Z Fold7 折叠、Z Fold7 展开<br>Z Fold8 折叠、Z Fold8 展开 |
| 平板 | 7 | iPad mini 5、iPad mini (A20 Pro)<br>iPad (A16)、iPad Pro 13 英寸<br>Surface Pro 7、Surface Pro 10<br>小型平板 |
| 通用 | 2 | 旧款 Android、超长屏 Android |

## 安装步骤

在 Git 项目根目录执行对应版本的命令

- Creator 2.4

    ```sh
    git submodule add -b master https://github.com/ougato/cocos-plugin-preview-phone.git packages/preview-phone
    ```

- Creator 3.8

    ```sh
    git submodule add -b master https://github.com/ougato/cocos-plugin-preview-phone.git extensions/preview-phone
    ```

> **安装完成后，重启 Cocos Creator 界面**

## 版本管理

### Creator 2.4

- 更新到最新稳定版

    ```sh
    git submodule update --remote -- packages/preview-phone
    ```

- 切换到指定版本，将 `TAG` 替换为版本标签

    ```sh
    git -C packages/preview-phone fetch --tags
    git -C packages/preview-phone switch --detach TAG
    ```

- 拉取项目后，同步团队锁定的版本

    ```sh
    git submodule update --init -- packages/preview-phone
    ```

### Creator 3.8

- 更新到最新稳定版

    ```sh
    git submodule update --remote -- extensions/preview-phone
    ```

- 切换到指定版本，将 `TAG` 替换为版本标签

    ```sh
    git -C extensions/preview-phone fetch --tags
    git -C extensions/preview-phone switch --detach TAG
    ```

- 拉取项目后，同步团队锁定的版本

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
