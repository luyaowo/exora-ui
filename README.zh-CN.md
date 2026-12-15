<div align="center">

<a href="https://luyaowo.github.io/exora-ui/">
  <img src="./apps/docs/public/logo.svg" width="64" height="64" alt="Exora UI 标志" />
</a>

# Exora UI

**轻盈清透的 React 19 开源移动端设计系统：60 个感官校准令牌、200 枚光学网格图标、20 套星际风缺省页插画、35 个交互组件与纯静态 AI-Native 端点。**

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://luyaowo.github.io/exora-ui/">在线文档</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#components">组件台（35）</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#icons/explorer">图标库（200）</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#ai">给 AI 用</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React%2019-TypeScript%20%C2%B7%20CSS%20Variables-18191A?style=flat-square" alt="React 19 TypeScript CSS Variables" />
  <img src="https://img.shields.io/badge/Components-35%20Mobile-3072F6?style=flat-square" alt="35 个移动端组件" />
  <img src="https://img.shields.io/badge/Icons-200%20SVGs-1FCCAA?style=flat-square" alt="200 SVG 图标" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-626366?style=flat-square" alt="MIT License" />
  </a>
</p>

</div>

---

## 界面一览

| 亮色模式（纯白纸面 + `#3072F6`） | 暗黑模式（`#111214` 暗夜基底） |
| :--: | :--: |
| ![首页亮色](./docs/assets/preview-overview-light.png) | ![首页暗色](./docs/assets/preview-overview-dark.png) |
| _5 幕交互式设计哲学展台：48×48 光学网格蓝图_ | _第 5 幕：暗夜星轨与轻盈空状态叙事_ |
| ![组件台亮色](./docs/assets/preview-components-light.png) | ![组件台暗色](./docs/assets/preview-components-dark.png) |
| _35 个移动端组件 + 375px 实时手机模拟器_ | _模拟器内全组件同步暗黑预览_ |
| ![色彩令牌链路](./docs/assets/preview-color-light.png) | ![图标检索页](./docs/assets/preview-icons-light.png) |
| _`Raw -> Semantic -> Component` 令牌链路与 WCAG 对比度_ | _200 枚 48×48 `currentColor` 矢量图标_ |

---

## 核心特性

- **零重依赖纯 CSS Variables 驱动**：基于 React 19 + TypeScript + `--exo-*` 语义变量构建。通过 `data-theme="dark"` 切换暗黑模式，通过 `data-accent="brand | green | red | orange | yellow"` 实时切换 5 套校准品牌色。
- **感官校准色彩体系（`@exora-ui/tokens`）**：以品牌蓝 `#3072F6 (H=220)` 为原点推导 5 组 9 阶功能色板与中性色阶（共 60 个色板令牌），配套 7 级移动端字阶（`24/32` 至 `12/16`）、`4px/8px` 空间系统与 7 级容器圆角。
- **200 枚纯净矢量图标（`@exora-ui/icons`）**：基于 `48×48` 光学网格绘制，全部归一为 `currentColor`，点击即可复制 React 组件代码。
- **35 个移动端组件 + 31 套矢量插画（`@exora-ui/react`）**：覆盖基础、导航（`NavBar` / `TabBar` / `Tabs` / `DropdownMenu` / `CascaderMenu`）、数据输入（12 项表单与选择器）、信息展示（7 项）、信息反馈（含 11 套状态插画的 `Result` 与 5 变体 `Dialog`）以及内置 20 套星际风矢量插画的 `Empty`。
- **AI-Native 纯静态规范端点**：构建时自动同步零漂移静态端点，可直接提供给 Claude Code、Cursor 或 Antigravity：
  - [`/llms.txt`](https://luyaowo.github.io/exora-ui/llms.txt)
  - [`/DESIGN.md`](https://luyaowo.github.io/exora-ui/DESIGN.md)
  - [`/tokens.json`](https://luyaowo.github.io/exora-ui/tokens.json)（W3C DTCG 2025.10 格式）

## 仓库结构

```text
exora-ui/
├── packages/
│   ├── tokens/   # 60 个色板、亮暗双模与 5 色校准 CSS Variables (--exo-*)
│   ├── icons/    # 200 枚清洗后的 48×48 SVG 与 React 图标组件
│   └── react/    # 35 个移动端 React 组件与 exora.css
├── apps/
│   └── docs/     # 交互式文档站、375px 手机模拟器与静态 AI 端点
└── scripts/      # 确定性 AI 端点生成脚本（llms.txt、tokens.json、DESIGN.md）
```

## 本地开发

```bash
npm install
npm run dev       # 启动本地文档站 http://localhost:4322
npm run ai:build  # 重新生成 llms.txt、tokens.json 与 DESIGN.md
npm run build     # 生成 AI 端点并构建生产静态站点
```

## 开源协议

采用 [MIT License](./LICENSE) 开源 · © 2026 Luyao Fan（[luyao.studio](https://luyao.studio)）
