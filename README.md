[![Version](https://img.shields.io/github/v/tag/ougato/cocos-plugin-preview-phone?label=version&sort=semver)](https://github.com/ougato/cocos-plugin-preview-phone/tags)
[![License](https://img.shields.io/github/license/ougato/cocos-plugin-preview-phone)](LICENSE)
[![Cocos Creator](https://img.shields.io/badge/Cocos_Creator-2.4%20%7C%203.8-007ACC)](#版本支持)
[![Stars](https://img.shields.io/github/stars/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/stargazers)
[![Forks](https://img.shields.io/github/forks/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/forks)
[![Issues](https://img.shields.io/github/issues/ougato/cocos-plugin-preview-phone)](https://github.com/ougato/cocos-plugin-preview-phone/issues)

# 手机预览

## 功能简介

在 Cocos Creator 浏览器预览中切换手机和平板机型，检查横竖屏布局、安全区和微信、抖音小游戏胶囊遮挡，并自动加速项目脚本加载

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
| 预设机型 | [121 个视口](#机型清单)，含 80 个基础视口和 41 个模拟器专用视口 |
| 安全区 | 有参考数据的机型可显示安全边界 |
| 小游戏胶囊 | 121 个视口均支持微信和抖音，可旋转或自定义位置 |
| 自定义尺寸 | 宽高各支持 160 至 4096 像素，使用通用边框 |
| 预览加速 | Creator 2.4 提前下载编译包并复用缓存，Creator 3.8 合并项目脚本请求，小项目及异常情况使用原生加载 |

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
| 微信模拟器 | 22 | Pixel 9、9 Pro、Windows、Mac 13 及以下、15、21 及以上<br>iPad mini 6/7、(10th)/Air 11、Pro 11/13 (M4)<br>Mate 80、Mate 70 Pro、Pura 80 Pro、nova 13、nova 14 Ultra、Pocket 2<br>Pura X、Pura X Max、Mate X6（各含内外屏） |
| 抖音模拟器 | 19 | iPad、iPad Pro 10.5/12.9、Nexus 5、5x、6、7<br>Mate 30、40 Pro、60（Android、HarmonyOS）、Honor 50<br>OPPO A58、Reno12、vivo X200、S19、Xiaomi 15、Redmi K70 Pro、Windows |

同型号且尺寸一致的预设直接复用基础视口，平台专用视口使用通用边框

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
4. 选择「微信」或「抖音」，点击胶囊图标开启预览，紫色表示已开启，再次点击关闭
5. 悬停胶囊图标可查看估算提示，切换到「自定义」会沿用上一平台的样式、位置和尺寸
6. 点击滑杆图标调整边距和宽高，点击回转箭头恢复当前机型的平台默认值
7. 切回「普通模式」恢复 Creator 原生视口和机型数据。浏览器允许本地存储时，刷新后沿用上次选择

预览尺寸变化时，重新执行 Widget 的 ONCE 对齐，便于检查不同机型的初始布局

预览加速自动启用，脚本编译完成后刷新即可加载最新代码

### 胶囊位置

| 数据来源 | 覆盖范围 |
| --- | --- |
| 微信开发者工具 2.02.2612010 | 30 组机型预设，横竖屏分别采集 |
| 抖音开发者工具 4.5.7 | 55 组机型预设，横竖屏分别采集 |
| 估算 | 缺少平台预设时，根据屏幕形状、安全区和平台边距计算 |

> 胶囊位置未经真机校准，外观仅供参考。若与真机有偏差，可在「自定义」中按真机数据调整

## 项目依赖

使用 Creator 原生浏览器预览工具栏。2.4 使用内置预览服务，3.8 使用默认模板或保留原生控件的 index.ejs

## 验证步骤

选择「手机模式」并切换到 iPhone 14，确认画面显示在机身内。旋转后画面应横向显示，刷新后仍选中该机型

## 常见问题

- **为什么显示尺寸比预设小？** 窗口空间不足时会等比缩小机身，放大浏览器窗口即可。外框和安全区为示意，实际遮挡以真机为准
- **构建后还能看到工具栏吗？** 工具栏只在 Creator 浏览器预览中显示

## 授权说明

[MIT 许可证](LICENSE)
