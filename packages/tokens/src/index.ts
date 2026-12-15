export interface ColorStep {
  step: number;
  name: string;
  hex: string;
  token: string;
  isBase?: boolean;
}

export interface ColorPalette {
  id: string;
  label: string;
  role: string;
  hue: number;
  perceptualLBefore: number;
  perceptualLAfter: number;
  steps: ColorStep[];
}

export const colorPalettes: ColorPalette[] = [
  {
    id: 'brand',
    label: 'Brand Blue',
    role: 'Primary / 品牌主色',
    hue: 220,
    perceptualLBefore: 49,
    perceptualLAfter: 49,
    steps: [
      { step: 1, name: 'Brand1', hex: '#EAF0FE', token: '--exo-brand-1' },
      { step: 2, name: 'Brand2', hex: '#D4E1FC', token: '--exo-brand-2' },
      { step: 3, name: 'Brand3', hex: '#AAC4FA', token: '--exo-brand-3' },
      { step: 4, name: 'Brand4', hex: '#81A8F7', token: '--exo-brand-4' },
      { step: 5, name: 'Brand5', hex: '#588CF5', token: '--exo-brand-5' },
      { step: 6, name: 'Brand6', hex: '#3072F6', token: '--exo-brand-6', isBase: true },
      { step: 7, name: 'Brand7', hex: '#215ACC', token: '--exo-brand-7' },
      { step: 8, name: 'Brand8', hex: '#123F99', token: '--exo-brand-8' },
      { step: 9, name: 'Brand9', hex: '#082766', token: '--exo-brand-9' },
    ],
  },
  {
    id: 'green',
    label: 'Jade Green',
    role: 'Success / 邻近色 (-60°)',
    hue: 168,
    perceptualLBefore: 71,
    perceptualLAfter: 49,
    steps: [
      { step: 1, name: 'Green1', hex: '#E9F7F4', token: '--exo-green-1' },
      { step: 2, name: 'Green2', hex: '#CCEBE4', token: '--exo-green-2' },
      { step: 3, name: 'Green3', hex: '#9AD8CB', token: '--exo-green-3' },
      { step: 4, name: 'Green4', hex: '#65C2B0', token: '--exo-green-4' },
      { step: 5, name: 'Green5', hex: '#34A690', token: '--exo-green-5' },
      { step: 6, name: 'Green6', hex: '#0F856D', token: '--exo-green-6', isBase: true },
      { step: 7, name: 'Green7', hex: '#0B6B58', token: '--exo-green-7' },
      { step: 8, name: 'Green8', hex: '#085243', token: '--exo-green-8' },
      { step: 9, name: 'Green9', hex: '#04382D', token: '--exo-green-9' },
    ],
  },
  {
    id: 'red',
    label: 'Coral Red',
    role: 'Danger / 对比色 (+120°)',
    hue: 6,
    perceptualLBefore: 56,
    perceptualLAfter: 49,
    steps: [
      { step: 1, name: 'Red1', hex: '#FDF0EE', token: '--exo-red-1' },
      { step: 2, name: 'Red2', hex: '#FADCD8', token: '--exo-red-2' },
      { step: 3, name: 'Red3', hex: '#F5B7AF', token: '--exo-red-3' },
      { step: 4, name: 'Red4', hex: '#EE8D81', token: '--exo-red-4' },
      { step: 5, name: 'Red5', hex: '#E86354', token: '--exo-red-5' },
      { step: 6, name: 'Red6', hex: '#E03E2D', token: '--exo-red-6', isBase: true },
      { step: 7, name: 'Red7', hex: '#B82E20', token: '--exo-red-7' },
      { step: 8, name: 'Red8', hex: '#8C2016', token: '--exo-red-8' },
      { step: 9, name: 'Red9', hex: '#5E130C', token: '--exo-red-9' },
    ],
  },
  {
    id: 'orange',
    label: 'Amber Orange',
    role: 'Warning / 互补同类色',
    hue: 28,
    perceptualLBefore: 64,
    perceptualLAfter: 50,
    steps: [
      { step: 1, name: 'Orange1', hex: '#FDF3E7', token: '--exo-orange-1' },
      { step: 2, name: 'Orange2', hex: '#FAE3C8', token: '--exo-orange-2' },
      { step: 3, name: 'Orange3', hex: '#F3C48E', token: '--exo-orange-3' },
      { step: 4, name: 'Orange4', hex: '#E8A152', token: '--exo-orange-4' },
      { step: 5, name: 'Orange5', hex: '#DB7D1E', token: '--exo-orange-5' },
      { step: 6, name: 'Orange6', hex: '#C85D00', token: '--exo-orange-6', isBase: true },
      { step: 7, name: 'Orange7', hex: '#A14A00', token: '--exo-orange-7' },
      { step: 8, name: 'Orange8', hex: '#783600', token: '--exo-orange-8' },
      { step: 9, name: 'Orange9', hex: '#4F2300', token: '--exo-orange-9' },
    ],
  },
  {
    id: 'yellow',
    label: 'Warm Yellow',
    role: 'Caution / 互补色 (+180°)',
    hue: 40,
    perceptualLBefore: 70,
    perceptualLAfter: 70,
    steps: [
      { step: 1, name: 'Yellow1', hex: '#FFF8EB', token: '--exo-yellow-1' },
      { step: 2, name: 'Yellow2', hex: '#FFF1D6', token: '--exo-yellow-2' },
      { step: 3, name: 'Yellow3', hex: '#FADFAA', token: '--exo-yellow-3' },
      { step: 4, name: 'Yellow4', hex: '#FAD282', token: '--exo-yellow-4' },
      { step: 5, name: 'Yellow5', hex: '#F7C359', token: '--exo-yellow-5' },
      { step: 6, name: 'Yellow6', hex: '#F6B430', token: '--exo-yellow-6', isBase: true },
      { step: 7, name: 'Yellow7', hex: '#C28C1F', token: '--exo-yellow-7' },
      { step: 8, name: 'Yellow8', hex: '#8F6511', token: '--exo-yellow-8' },
      { step: 9, name: 'Yellow9', hex: '#5C4007', token: '--exo-yellow-9' },
    ],
  },
];

export interface AccentTheme {
  id: 'brand' | 'green' | 'red' | 'orange' | 'ink';
  label: string;
  shortLabel: string;
  hex: string;
  activeHex: string;
  softHex: string;
  token: string;
  activeToken: string;
  softToken: string;
}

export const accentThemes: AccentTheme[] = [
  {
    id: 'brand',
    label: 'Brand Blue',
    shortLabel: 'Blue',
    hex: '#3072F6',
    activeHex: '#215ACC',
    softHex: '#EAF0FE',
    token: '--exo-brand-6',
    activeToken: '--exo-brand-7',
    softToken: '--exo-brand-1',
  },
  {
    id: 'green',
    label: 'Jade Green',
    shortLabel: 'Jade',
    hex: '#0F856D',
    activeHex: '#0B6B58',
    softHex: '#E9F7F4',
    token: '--exo-green-6',
    activeToken: '--exo-green-7',
    softToken: '--exo-green-1',
  },
  {
    id: 'red',
    label: 'Coral Red',
    shortLabel: 'Red',
    hex: '#E03E2D',
    activeHex: '#B82E20',
    softHex: '#FDF0EE',
    token: '--exo-red-6',
    activeToken: '--exo-red-7',
    softToken: '--exo-red-1',
  },
  {
    id: 'orange',
    label: 'Amber Orange',
    shortLabel: 'Orange',
    hex: '#C85D00',
    activeHex: '#A14A00',
    softHex: '#FDF3E7',
    token: '--exo-orange-6',
    activeToken: '--exo-orange-7',
    softToken: '--exo-orange-1',
  },
  {
    id: 'ink',
    label: 'Obsidian Ink',
    shortLabel: 'Ink',
    hex: '#18191A',
    activeHex: '#0D0E0F',
    softHex: '#F0F2F5',
    token: '--exo-gray-1',
    activeToken: '#0D0E0F',
    softToken: '--exo-gray-8',
  },
];

export const neutralColors = [
  { name: 'White1', hex: '#FFFFFF', token: '--exo-white', usage: '卡片/浮层纯白背景' },
  { name: 'Background', hex: '#F5F5F5', token: '--exo-surface-page', usage: '页面底层背景色' },
  { name: 'Gray8', hex: '#F0F2F5', token: '--exo-gray-8', usage: '轻容器填充 / 输入框底色' },
  { name: 'Gray7', hex: '#E8EAED', token: '--exo-gray-7', usage: '分割线 / 弱边框' },
  { name: 'Gray6', hex: '#DCE0E6', token: '--exo-gray-6', usage: '常规边框 / 禁用底色' },
  { name: 'Gray5 / Font5', hex: '#C4C7CC', token: '--exo-gray-5', usage: '占位文字 / 禁用图标' },
  { name: 'Gray4 / Font4', hex: '#939599', token: '--exo-gray-4', usage: '辅助说明文字' },
  { name: 'Gray3 / Font3', hex: '#626366', token: '--exo-gray-3', usage: '次要正文文字' },
  { name: 'Gray2 / Font2', hex: '#313233', token: '--exo-gray-2', usage: '常规正文 / 列表小标题' },
  { name: 'Gray1 / Font1', hex: '#18191A', token: '--exo-gray-1', usage: '主标题 / 强调文字' },
];

export const typographyScale = [
  { name: 'Display', size: 24, lineHeight: 32, token: '--exo-text-display-size', usage: '页面大标题 / 关键数据展示' },
  { name: 'Headline', size: 22, lineHeight: 30, token: '--exo-text-headline-size', usage: '二级页面标题 / 弹窗主标题' },
  { name: 'Title', size: 17, lineHeight: 24, token: '--exo-text-title-size', usage: '导航栏标题 / 模块卡片标题' },
  { name: 'Body', size: 15, lineHeight: 22, token: '--exo-text-body-size', usage: '主要正文 / 列表项主文案' },
  { name: 'Body2', size: 14, lineHeight: 20, token: '--exo-text-body2-size', usage: '次要正文 / 按钮与表单内容' },
  { name: 'Support', size: 13, lineHeight: 18, token: '--exo-text-support-size', usage: '辅助提示 / 副标题说明' },
  { name: 'Label', size: 12, lineHeight: 16, token: '--exo-text-label-size', usage: '标签 / 徽章 / 底部导航文字' },
];

export const radiusScale = [
  { name: 'None', value: '0px', token: '--exo-radius-none', usage: '通栏分割 / 贴边容器' },
  { name: 'XS', value: '2px', token: '--exo-radius-xs', usage: '极小角标 / 细微标签' },
  { name: 'S', value: '4px', token: '--exo-radius-sm', usage: '复选框 / 紧凑标签' },
  { name: 'M', value: '8px', token: '--exo-radius-md', usage: '按钮 / 输入框 / 小卡片' },
  { name: 'L', value: '12px', token: '--exo-radius-lg', usage: '标准内容卡片 / 列表容器' },
  { name: 'XL', value: '16px', token: '--exo-radius-xl', usage: '底部弹窗 / 对话框容器' },
  { name: 'Full', value: '9999px', token: '--exo-radius-full', usage: '胶囊按钮 / Chips / 徽章' },
];
