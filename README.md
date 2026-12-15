<div align="center">

<a href="https://luyaowo.github.io/exora-ui/">
  <img src="./apps/docs/public/logo.svg" width="64" height="64" alt="Exora UI Logo" />
</a>

# Exora UI

**A light, airy, mobile-first React 19 design system with calibrated tokens, 200 optical-grid icons, cosmic empty states, and AI-Native static endpoints.**

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://luyaowo.github.io/exora-ui/">Live Docs</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#components">Components (35)</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#icons/explorer">Icons (200)</a> ·
  <a href="https://luyaowo.github.io/exora-ui/#ai">For AI</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React%2019-TypeScript%20%C2%B7%20CSS%20Variables-18191A?style=flat-square" alt="React 19 TypeScript CSS Variables" />
  <img src="https://img.shields.io/badge/Components-35%20Mobile-3072F6?style=flat-square" alt="35 Mobile Components" />
  <img src="https://img.shields.io/badge/Icons-200%20SVGs-1FCCAA?style=flat-square" alt="200 SVG Icons" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-626366?style=flat-square" alt="MIT License" />
  </a>
</p>

</div>

---

## Visual Preview

| Light Mode (`#FFFFFF` Paper + `#3072F6`) | Dark Mode (`#111214` Ground) |
| :--: | :--: |
| ![Overview Light](./docs/assets/preview-overview-light.png) | ![Overview Dark](./docs/assets/preview-overview-dark.png) |
| _5-Act Interactive Exhibition: 48×48 Optical Icon Grid_ | _Act 05: Cosmic Calm Orbital Exhibit in Dark Mode_ |
| ![Components Light](./docs/assets/preview-components-light.png) | ![Components Dark](./docs/assets/preview-components-dark.png) |
| _35 Mobile Components + 375px Live Device Simulator_ | _Full Dark Mode Parity Inside Simulator_ |
| ![Color System](./docs/assets/preview-color-light.png) | ![Icon Explorer](./docs/assets/preview-icons-light.png) |
| _Token Chain (`Raw -> Semantic -> Component`) & WCAG Contrast_ | _200 Optical-Grid `currentColor` Icons_ |

---

## Highlights

- **Zero Heavy Runtime Dependencies**: Built with React 19, TypeScript, and pure CSS Variables (`--exo-*`). Switch Light/Dark via `data-theme="dark"` and 5 calibrated accents via `data-accent="brand | green | red | orange | yellow"`.
- **Calibrated Color System (`@exora-ui/tokens`)**: 60 color swatches (5 perceptual-lightness-calibrated 9-step ramps derived from Brand Blue `#3072F6` + Neutrals), 7 mobile typography levels (`24/32` to `12/16`), `4px/8px` spacing, and 7-level container radius.
- **200 Clean Vector Icons (`@exora-ui/icons`)**: Authored on a `48×48` optical grid and normalized to `currentColor` for seamless theming.
- **35 Mobile Components + 31 Illustrations (`@exora-ui/react`)**: Foundation, Navigation (`NavBar`, `TabBar`, `Tabs`, `DropdownMenu`, `CascaderMenu`), Data Entry (12 inputs & pickers), Data Display (7 components), Feedback (`Dialog`, `ActionSheet`, `ShareSheet`, `Toast`, `Popover`, `Result` with 11 status SVGs), and `Empty` with 20 cosmic ice-blue illustrations.
- **AI-Native Static Endpoints**: Auto-generated zero-drift specs published directly on GitHub Pages:
  - [`/llms.txt`](https://luyaowo.github.io/exora-ui/llms.txt)
  - [`/DESIGN.md`](https://luyaowo.github.io/exora-ui/DESIGN.md)
  - [`/tokens.json`](https://luyaowo.github.io/exora-ui/tokens.json) (W3C DTCG 2025.10)

## Monorepo Architecture

```text
exora-ui/
├── packages/
│   ├── tokens/   # 60 swatches, Light/Dark & 5-accent CSS Variables (--exo-*)
│   ├── icons/    # 200 cleaned 48×48 SVGs + React icon components
│   └── react/    # 35 mobile-first React components + exora.css
├── apps/
│   └── docs/     # Interactive docs site, 375px mobile simulator & public endpoints
└── scripts/      # Deterministic AI artifact generator (llms.txt, tokens.json, DESIGN.md)
```

## Quick Start

```bash
npm install
npm run dev       # Start interactive docs at http://localhost:4322
npm run ai:build  # Regenerate llms.txt, tokens.json & DESIGN.md
npm run build     # Build AI endpoints + production docs bundle
```

## License

[MIT](./LICENSE) © 2026 Luyao Fan ([luyao.studio](https://luyao.studio))
