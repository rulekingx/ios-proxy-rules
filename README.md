# iOS / iPadOS / Apple TV 代理分流规则集（Shadowrocket / Loon / Clash iOS / Clash Mi）

面向苹果全家桶（**iPhone / iPad / Mac / Apple TV**）的轻量级无误杀分流配置、Loon 插件与 tvOS 4K 流媒体覆写模板。适配 **Shadowrocket v2.2.93**、**Loon v3.5.3**、**Clash iOS v1.0.19** 与 **Clash Mi v1.0.34**。

> 最近更新：`2026-12-23` · 兼容 iOS 18 / iPadOS / tvOS 17+

## 目录结构

```text
ios-proxy-rules/
├── shadowrocket/
│   └── lazy-ai-adblock.conf       # Shadowrocket 小火箭懒人分流（国内/Apple CDN 直连 + 去广告 + AI/TikTok/4K 解锁）
├── loon/
│   ├── ai-streaming-rules.list    # Loon 远程规则集（ChatGPT / Claude / Gemini / Grok / TikTok / Netflix）
│   └── adblock-lite.plugin        # Loon 轻量级无误杀去广告插件
├── clash-ios/
│   └── apple-tv-override.yaml     # Clash iOS / Clash Mi / Apple TV 4K 分流与 DoH 覆写模板
├── scripts/
│   └── check-rules.mjs            # 零依赖 Node.js 规则语法与去重校验脚本
└── LICENSE                        # MIT License
```

## 快速使用

### 1. Shadowrocket（小火箭）一键导入懒人配置
在 Shadowrocket「配置」页点击右上角 `+`，粘贴以下远程配置地址即可：
```text
https://raw.githubusercontent.com/rulekingx/ios-proxy-rules/main/shadowrocket/lazy-ai-adblock.conf
```

### 2. Loon 远程规则与插件订阅
- **AI 与流媒体规则**：`https://raw.githubusercontent.com/rulekingx/ios-proxy-rules/main/loon/ai-streaming-rules.list`
- **轻量去广告插件**：`https://raw.githubusercontent.com/rulekingx/ios-proxy-rules/main/loon/adblock-lite.plugin`

### 3. 本地校验自定义规则文件
```bash
node scripts/check-rules.mjs shadowrocket/lazy-ai-adblock.conf loon/ai-streaming-rules.list loon/adblock-lite.plugin
```

## 可视化在线规则生成器

纯浏览器本地运行，勾选开关即可导出 `.conf` 配置：
- [Shadowrocket & Loon Rules Studio](https://shadowrocket-rules-studio.pages.dev/)

## 相关苹果端客户端中文文档

- **Shadowrocket（小火箭 v2.2.93）** 美区下载与扫码配置指南：[shadowrocketapp.online](https://shadowrocketapp.online/)
- **Clash Mi（v1.0.34 免费五端）** iOS 免费安装与 ChatGPT 语音排错：[clashmi.sbs](https://clashmi.sbs/)
- **Clash iOS（v1.0.19 原生版）** iCloud 同步与 Apple TV 4K 指南：[clashios.cfd](https://clashios.cfd/)
- **Loon（v3.5.3）** 插件与分流策略指南：[loonios.one](https://loonios.one/)

## 配套桌面与核心规则仓库

- **Mihomo / Clash（FlClash / Bettbox / Clash Verge Rev / Clash Party）**：[rulekingx/mihomo-ai-rules](https://github.com/rulekingx/mihomo-ai-rules)
- **sing-box 1.14+ / v2rayN 7.x 原生 `.srs` 模板**：[rulekingx/singbox-ruleset-templates](https://github.com/rulekingx/singbox-ruleset-templates)
