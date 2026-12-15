# Exora UI Design Constitution (DESIGN.md)

> Version: v0.2 | Target: Mobile-First React 19 + CSS Variables | License: MIT
> Docs: https://luyaowo.github.io/exora-ui/

## 1. Visual Identity & Surface Philosophy
- **Aesthetic**: Crisp, airy, light-first mobile design system centered on cool-neutral white paper (`#FFFFFF`), subtle cool page ground (`#F5F5F5`), and Brand Blue (`#3072F6`, H=220).
- **Dark Mode**: Toggle via `data-theme="dark"` on `<html>`. Page ground `#111214`, elevated cards `#1B1D21`, crisp hairline borders `#282B31`.
- **5 Calibrated Accents**: Switch via `data-accent="brand" | "green" | "red" | "orange" | "yellow"` on `<html>`. Never hardcode hex values inside components; always consume `--exo-color-primary`, `--exo-color-primary-soft`, `--exo-text-*`, and `--exo-surface-*`.

## 2. Mobile Ergonomics & Guardrails
- **Touch Targets**: Button heights are locked to Large `48px`, Medium `40px`, Small `32px`; text inputs `44px`; NavBar `48px`; TabBar `56px`.
- **Spacing System**: Strict `4px / 8px` grid (`--exo-space-1` through `--exo-space-10`).
- **Container Radius**: 7-level scale from `0px` (`none`) to `16px` (`xl`) and `9999px` (`full`). Cards default to `12px`; Dialogs `16px`.
- **Typography Scale**: 7 mobile levels from `Display 24/32` down to `Label 12/16`. Keep body text at `14px–15px` (`--exo-text-body2-size` / `--exo-text-body-size`), never below `12px`.

## 3. Iconography & Vector Assets
- **@exora-ui/icons**: 200 monochrome icons authored on a `48×48` optical grid and normalized to `currentColor`. Always import named React components (e.g. `<Home2Icon size={20} />`).
- **Empty States**: 20 celestial ice-blue vector illustrations built into `<Empty variant="..." />`.
- **Status Illustrations**: 11 result/dialog feedback SVGs built into `<Result illustration="..." />`.

## 4. Component Inventory (35 Components)
- **Foundation**: `Button`, `Chip`, `Divider`, `Overlay`
- **Navigation**: `NavBar`, `TabBar`, `Tabs` (segmented / line / nav), `DropdownMenu` (list / list-actions / tags / tags-outline), `Cascader`, `CascaderMenu`
- **Data Entry**: `SearchBar`, `Picker`, `DatePicker`, `RadioGroup`, `Checkbox`, `Switch`, `Input`, `Textarea`, `Slider` (single & range), `Stepper`, `Rate`, `Upload`
- **Data Display**: `List`, `ListItem`, `Avatar`, `Badge`, `Card`, `NoticeBar`, `Tag`, `Steps` (horizontal / error / vertical)
- **Feedback**: `Dialog` (confirm / danger / vertical / input / illustration), `ActionSheet`, `ShareSheet`, `Toast` (horizontal & vertical HUD), `Popover`, `Result`
- **Empty States**: `Empty` (20 variants)
