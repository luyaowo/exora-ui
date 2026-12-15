import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'apps/docs/public');

// Read tokens source to extract palettes & typography deterministically
const tokensCss = fs.readFileSync(path.join(root, 'packages/tokens/src/tokens.css'), 'utf8');
const iconMetaTs = fs.readFileSync(path.join(root, 'packages/icons/src/meta.ts'), 'utf8');
const iconNames = [...iconMetaTs.matchAll(/"name": "([^"]+)"/g)].map((m) => m[1]);
const iconComponents = [...iconMetaTs.matchAll(/"componentName": "([^"]+)"/g)].map((m) => m[1]);

// Parse CSS custom properties from :root block
const rootMatch = tokensCss.match(/:root\s*\{([\s\S]*?)\n\}/);
const rootVars = {};
if (rootMatch) {
  for (const m of rootMatch[1].matchAll(/(--exo-[a-z0-9-]+):\s*([^;]+);/g)) {
    rootVars[m[1]] = m[2].trim();
  }
}

// 1. Generate W3C DTCG tokens.json
const dtcg = {
  $schema: 'https://design-tokens.github.io/community-group/format/2025.10/',
  $description: 'Exora UI v0.2 Design Tokens (Mobile-First, Light/Dark & 5 Calibrated Accents)',
  color: {
    primitive: {},
    semantic: {},
  },
  typography: {
    fontFamily: {
      sans: { $value: rootVars['--exo-font-sans'], $type: 'fontFamily' },
      mono: { $value: rootVars['--exo-font-mono'], $type: 'fontFamily' },
    },
    scale: {
      display: { $value: { fontSize: '24px', lineHeight: '32px', fontWeight: 600 }, $type: 'typography' },
      headline: { $value: { fontSize: '22px', lineHeight: '30px', fontWeight: 600 }, $type: 'typography' },
      title: { $value: { fontSize: '17px', lineHeight: '24px', fontWeight: 600 }, $type: 'typography' },
      body: { $value: { fontSize: '15px', lineHeight: '22px', fontWeight: 400 }, $type: 'typography' },
      body2: { $value: { fontSize: '14px', lineHeight: '20px', fontWeight: 400 }, $type: 'typography' },
      support: { $value: { fontSize: '13px', lineHeight: '18px', fontWeight: 400 }, $type: 'typography' },
      label: { $value: { fontSize: '12px', lineHeight: '16px', fontWeight: 400 }, $type: 'typography' },
    },
  },
  radius: {},
  spacing: {},
};

for (const [k, v] of Object.entries(rootVars)) {
  if (/^--exo-(brand|red|orange|green|yellow|gray|white|bg-page-raw)/.test(k)) {
    dtcg.color.primitive[k.replace('--exo-', '')] = { $value: v, $type: 'color' };
  } else if (/^--exo-(color|text|surface|border)-/.test(k)) {
    dtcg.color.semantic[k.replace('--exo-', '')] = { $value: v, $type: 'color' };
  } else if (k.startsWith('--exo-radius-')) {
    dtcg.radius[k.replace('--exo-radius-', '')] = { $value: v, $type: 'dimension' };
  } else if (k.startsWith('--exo-space-')) {
    dtcg.spacing[k.replace('--exo-space-', '')] = { $value: v, $type: 'dimension' };
  }
}

fs.writeFileSync(path.join(outDir, 'tokens.json'), JSON.stringify(dtcg, null, 2) + '\n', 'utf8');

// 2. Generate DESIGN.md (Agent-ready Design Constitution)
const designMd = `# Exora UI Design Constitution (DESIGN.md)

> Version: v0.2 | Target: Mobile-First React 19 + CSS Variables | License: MIT
> Docs: https://luyaowo.github.io/exora-ui/

## 1. Visual Identity & Surface Philosophy
- **Aesthetic**: Crisp, airy, light-first mobile design system centered on cool-neutral white paper (\`#FFFFFF\`), subtle cool page ground (\`#F5F5F5\`), and Brand Blue (\`#3072F6\`, H=220).
- **Dark Mode**: Toggle via \`data-theme="dark"\` on \`<html>\`. Page ground \`#111214\`, elevated cards \`#1B1D21\`, crisp hairline borders \`#282B31\`.
- **5 Calibrated Accents**: Switch via \`data-accent="brand" | "green" | "red" | "orange" | "yellow"\` on \`<html>\`. Never hardcode hex values inside components; always consume \`--exo-color-primary\`, \`--exo-color-primary-soft\`, \`--exo-text-*\`, and \`--exo-surface-*\`.

## 2. Mobile Ergonomics & Guardrails
- **Touch Targets**: Button heights are locked to Large \`48px\`, Medium \`40px\`, Small \`32px\`; text inputs \`44px\`; NavBar \`48px\`; TabBar \`56px\`.
- **Spacing System**: Strict \`4px / 8px\` grid (\`--exo-space-1\` through \`--exo-space-10\`).
- **Container Radius**: 7-level scale from \`0px\` (\`none\`) to \`16px\` (\`xl\`) and \`9999px\` (\`full\`). Cards default to \`12px\`; Dialogs \`16px\`.
- **Typography Scale**: 7 mobile levels from \`Display 24/32\` down to \`Label 12/16\`. Keep body text at \`14px–15px\` (\`--exo-text-body2-size\` / \`--exo-text-body-size\`), never below \`12px\`.

## 3. Iconography & Vector Assets
- **@exora-ui/icons**: ${iconNames.length} monochrome icons authored on a \`48×48\` optical grid and normalized to \`currentColor\`. Always import named React components (e.g. \`<Home2Icon size={20} />\`).
- **Empty States**: 20 celestial ice-blue vector illustrations built into \`<Empty variant="..." />\`.
- **Status Illustrations**: 11 result/dialog feedback SVGs built into \`<Result illustration="..." />\`.

## 4. Component Inventory (35 Components)
- **Foundation**: \`Button\`, \`Chip\`, \`Divider\`, \`Overlay\`
- **Navigation**: \`NavBar\`, \`TabBar\`, \`Tabs\` (segmented / line / nav), \`DropdownMenu\` (list / list-actions / tags / tags-outline), \`Cascader\`, \`CascaderMenu\`
- **Data Entry**: \`SearchBar\`, \`Picker\`, \`DatePicker\`, \`RadioGroup\`, \`Checkbox\`, \`Switch\`, \`Input\`, \`Textarea\`, \`Slider\` (single & range), \`Stepper\`, \`Rate\`, \`Upload\`
- **Data Display**: \`List\`, \`ListItem\`, \`Avatar\`, \`Badge\`, \`Card\`, \`NoticeBar\`, \`Tag\`, \`Steps\` (horizontal / error / vertical)
- **Feedback**: \`Dialog\` (confirm / danger / vertical / input / illustration), \`ActionSheet\`, \`ShareSheet\`, \`Toast\` (horizontal & vertical HUD), \`Popover\`, \`Result\`
- **Empty States**: \`Empty\` (20 variants)
`;

fs.writeFileSync(path.join(outDir, 'DESIGN.md'), designMd, 'utf8');

// 3. Generate llms.txt
const llmsTxt = `# Exora UI

> Exora UI is a mobile-first, open-source React 19 design system built with zero heavy runtime dependencies, pure CSS Variables, ${iconNames.length} optical-grid vector icons, 35 mobile components, 20 celestial empty-state illustrations, and 11 status illustrations.

## Primary Endpoints
- Live Docs: https://luyaowo.github.io/exora-ui/
- Repository: https://github.com/luyaowo/exora-ui
- Design Constitution: https://luyaowo.github.io/exora-ui/DESIGN.md
- W3C DTCG Tokens: https://luyaowo.github.io/exora-ui/tokens.json

## Workspace Packages
- \`@exora-ui/tokens\`: 60 calibrated color swatches (5 x 9-step functional ramps + neutrals), Light/Dark + 5-accent semantic CSS Variables (\`--exo-*\`), typography, spacing, and radius tokens.
- \`@exora-ui/icons\`: ${iconNames.length} clean \`48×48\` React SVG icons normalized to \`currentColor\`.
- \`@exora-ui/react\`: 35 mobile-first React components + \`@exora-ui/react/styles/exora.css\`.

## Quick Usage
\`\`\`tsx
import '@exora-ui/tokens/tokens.css';
import '@exora-ui/react/styles/exora.css';
import { Button, NavBar, Switch, Empty } from '@exora-ui/react';
import { Home2Icon, SearchIcon } from '@exora-ui/icons';
\`\`\`

## Theme Switching Attributes
- Dark mode: \`<html data-theme="dark">\`
- Accent theme: \`<html data-accent="brand | green | red | orange | yellow">\`

## Sample Icon Exports (${iconComponents.length} total)
${iconComponents.slice(0, 40).join(', ')} ...
`;

fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt, 'utf8');
console.log(`Generated AI artifacts: tokens.json, DESIGN.md, llms.txt (${iconNames.length} icons indexed).`);
