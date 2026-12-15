import React, { useState } from 'react';
import { colorPalettes } from '@exora-ui/tokens';
import {
  AddIcon,
  BluetoothIcon,
  CameraIcon,
  CheckIcon,
  HeartIcon,
  Home2Icon,
  RocketIcon,
  ScanIcon,
  SearchIcon,
  SettingsIcon,
  Star2Icon,
  WifiIcon,
} from '@exora-ui/icons';
import {
  Badge,
  Button,
  Chip,
  NoticeBar,
  Rate,
  Slider,
  Stepper,
  Switch,
  Tabs,
} from '@exora-ui/react';

export type AccentId = 'brand' | 'green' | 'red' | 'orange' | 'yellow';

export function hexContrastRatio(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const l1 = lum(hexA);
  const l2 = lum(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

const FEATURED_ICONS = [
  { name: 'home2', Comp: Home2Icon },
  { name: 'search', Comp: SearchIcon },
  { name: 'heart', Comp: HeartIcon },
  { name: 'star2', Comp: Star2Icon },
  { name: 'wifi', Comp: WifiIcon },
  { name: 'bluetooth', Comp: BluetoothIcon },
  { name: 'scan', Comp: ScanIcon },
  { name: 'camera', Comp: CameraIcon },
  { name: 'rocket', Comp: RocketIcon },
  { name: 'settings', Comp: SettingsIcon },
  { name: 'check', Comp: CheckIcon },
  { name: 'add', Comp: AddIcon },
];

const FEATURED_EMPTIES = [
  { key: 'rocket', title: '即将上线', desc: 'Rocket' },
  { key: 'bot', title: 'AI 对话', desc: 'Assistant' },
  { key: 'data', title: '暂无数据', desc: 'Orbit UFO' },
  { key: 'network', title: '网络异常', desc: 'Planet' },
];

const FEATURED_RESULTS = [
  { key: 'result-success', label: '提交成功' },
  { key: 'result-packing', label: '打包备货' },
  { key: 'dialog-bell', label: '待办提醒' },
  { key: 'result-refund', label: '款项退回' },
];

export interface OverviewPageProps {
  accent: AccentId;
  onAccentChange: (accent: AccentId) => void;
  onNavigate: (section: 'components' | 'icons' | 'color' | 'foundations' | 'ai') => void;
  onCopy: (text: string, label: string) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  accent,
  onAccentChange,
  onNavigate,
  onCopy,
}) => {
  const [swLive, setSwLive] = useState(true);
  const [swHaptic, setSwHaptic] = useState(false);
  const [sliderVal, setSliderVal] = useState(68);
  const [stepVal, setStepVal] = useState(2);
  const [rateVal, setRateVal] = useState(4);
  const [segTab, setSegTab] = useState('design');
  const [emptyIdx, setEmptyIdx] = useState(0);

  const activePalette = colorPalettes.find((p) => p.id === accent) ?? colorPalettes[0];
  const baseHex = activePalette.steps.find((s) => s.isBase)?.hex ?? '#3072F6';
  const contrastWhite = hexContrastRatio(baseHex, '#FFFFFF');
  const contrastInk = hexContrastRatio(baseHex, '#18191A');
  const currentEmpty = FEATURED_EMPTIES[emptyIdx];

  return (
    <div className="overview-page">
      <section className="overview-hero">
        <div className="docs-hero__eyebrow">EXORA UI · V0.2 · MOBILE-FIRST DESIGN SYSTEM</div>
        <h1 className="overview-hero__title">轻盈清透的移动端设计系统</h1>
        <p className="overview-hero__desc">
          面向 React 19 与纯 CSS Variables 构建的开源移动端组件库：涵盖 60 个感官校准色彩令牌、200 枚 48×48 矢量图标、20 套星际风缺省页插画、35 个交互组件与 AI-Native 静态规范端点。
        </p>

        <div className="overview-hero__actions">
          <Button variant="primary" size="md" pill onClick={() => onNavigate('components')}>
            浏览 35 个组件
          </Button>
          <Button variant="outline" size="md" pill onClick={() => onNavigate('icons')}>
            探索 200 枚图标
          </Button>
          <Button variant="ghost" size="md" pill onClick={() => onNavigate('ai')}>
            For AI 端点 →
          </Button>
        </div>

        <div className="overview-stats">
          <div className="overview-stat">
            <span className="overview-stat__num">35</span>
            <span className="overview-stat__label">移动端 React 组件</span>
          </div>
          <div className="overview-stat">
            <span className="overview-stat__num">200</span>
            <span className="overview-stat__label">48px 光学网格图标</span>
          </div>
          <div className="overview-stat">
            <span className="overview-stat__num">60</span>
            <span className="overview-stat__label">校准色彩与语义令牌</span>
          </div>
          <div className="overview-stat">
            <span className="overview-stat__num">31</span>
            <span className="overview-stat__label">缺省与状态矢量插画</span>
          </div>
        </div>
      </section>

      <section className="bento-grid" aria-label="Exora UI 交互特性展台">
        {/* Tile 1: Live 5-Accent Theme Switcher & Token Preview */}
        <div className="bento-card bento-card--span2">
          <div className="bento-card__top">
            <div className="bento-accent-bar" role="radiogroup" aria-label="切换 5 套校准品牌色">
              {colorPalettes.map((pal) => {
                const hex = pal.steps.find((s) => s.isBase)?.hex ?? '#3072F6';
                const selected = pal.id === accent;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`bento-accent-pill ${selected ? 'is-active' : ''}`}
                    onClick={() => onAccentChange(pal.id as AccentId)}
                  >
                    <span className="bento-accent-dot" style={{ background: hex }} />
                    <span>{pal.label.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>

            <div className="bento-theme-stage">
              <div className="bento-theme-preview">
                <Button variant="primary" size="sm" pill>确认提交</Button>
                <Button variant="secondary" size="sm" pill>次要操作</Button>
                <Chip selected icon={<CheckIcon size={13} />}>Tokens</Chip>
                <Badge tone="brand">v0.2</Badge>
              </div>
              <div className="bento-wcag-row">
                <span className="typo-mono">{baseHex}</span>
                <span>·</span>
                <span className="typo-mono">
                  白字 {contrastWhite.toFixed(2)}:1 {contrastWhite >= 7 ? 'AAA' : contrastWhite >= 4.5 ? 'AA' : 'Large'}
                </span>
                <span>·</span>
                <span className="typo-mono">
                  墨字 {contrastInk.toFixed(2)}:1 {contrastInk >= 7 ? 'AAA' : contrastInk >= 4.5 ? 'AA' : 'Large'}
                </span>
              </div>
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('color')}>
            <span>5 色实时换肤与色彩链路</span>
            <span className="typo-mono">Color ↗</span>
          </button>
        </div>

        {/* Tile 2: Tactile Mobile Controls */}
        <div className="bento-card">
          <div className="bento-card__top bento-controls-stage">
            <div className="bento-control-row">
              <span className="bento-control-label">实时令牌联动</span>
              <Switch checked={swLive} onChange={setSwLive} aria-label="实时令牌联动" />
            </div>
            <div className="bento-control-row">
              <span className="bento-control-label">触感反馈</span>
              <Switch checked={swHaptic} onChange={setSwHaptic} color="#1FCCAA" aria-label="触感反馈" />
            </div>
            <div style={{ width: '100%' }}>
              <div className="bento-control-row" style={{ marginBottom: 6 }}>
                <span className="bento-control-label">圆角与阻尼</span>
                <span className="typo-mono">{sliderVal}%</span>
              </div>
              <Slider value={sliderVal} onChange={setSliderVal} />
            </div>
            <div className="bento-control-row">
              <Stepper value={stepVal} onChange={setStepVal} min={0} max={9} />
              <Rate size={16} value={rateVal} onChange={setRateVal} />
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('components')}>
            <span>数据录入与触控控件</span>
            <span className="typo-mono">12 项 ↗</span>
          </button>
        </div>

        {/* Tile 3: Celestial Empty States */}
        <div className="bento-card">
          <div className="bento-card__top bento-empty-stage">
            <img
              src={`empty-states/${currentEmpty.key}.svg`}
              alt={currentEmpty.title}
              width={104}
              height={104}
            />
            <div className="bento-empty-caption">
              <strong>{currentEmpty.title}</strong>
              <span className="typo-mono">{currentEmpty.desc}</span>
            </div>
            <div className="bento-empty-dots">
              {FEATURED_EMPTIES.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  className={`bento-mini-tab ${idx === emptyIdx ? 'is-active' : ''}`}
                  onClick={() => setEmptyIdx(idx)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('components')}>
            <span>星际风缺省页插画</span>
            <span className="typo-mono">20 套 ↗</span>
          </button>
        </div>

        {/* Tile 4: 200 Icons Mini Wall */}
        <div className="bento-card">
          <div className="bento-card__top">
            <div className="bento-icon-grid">
              {FEATURED_ICONS.map(({ name, Comp }) => (
                <button
                  key={name}
                  type="button"
                  className="bento-icon-cell"
                  title={`点击复制 ${name}`}
                  onClick={() => onCopy(`<${name.charAt(0).toUpperCase() + name.slice(1)}Icon size={20} />`, name)}
                >
                  <Comp size={20} />
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('icons')}>
            <span>48×48 矢量图标库</span>
            <span className="typo-mono">200 枚 ↗</span>
          </button>
        </div>

        {/* Tile 5: 11 Result & Status Illustrations */}
        <div className="bento-card">
          <div className="bento-card__top">
            <div className="bento-result-grid">
              {FEATURED_RESULTS.map((item) => (
                <div key={item.key} className="bento-result-cell">
                  <img src={`illustrations/${item.key}.svg`} alt={item.label} width={44} height={44} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('components')}>
            <span>状态与反馈矢量插画</span>
            <span className="typo-mono">11 套 ↗</span>
          </button>
        </div>

        {/* Tile 6 (span 2): Navigation & AI-Native Endpoints */}
        <div className="bento-card bento-card--span2">
          <div className="bento-card__top bento-dual-stage">
            <div className="bento-dual-col">
              <Tabs
                value={segTab}
                onChange={setSegTab}
                options={[
                  { value: 'design', label: '规范' },
                  { value: 'code', label: '代码' },
                  { value: 'ai', label: 'AI 端点' },
                ]}
              />
              <NoticeBar tone="brand">
                {segTab === 'design'
                  ? '纯白纸面 + 4px/8px 空间网格，支持明暗双主题。'
                  : segTab === 'code'
                    ? 'React 19 + TypeScript + 零重依赖纯 CSS Variables。'
                    : '提供 llms.txt、tokens.json (DTCG) 与 DESIGN.md。'}
              </NoticeBar>
            </div>
            <div className="bento-ai-box">
              <div className="bento-ai-box__head">
                <span className="typo-mono">AI-NATIVE ENDPOINTS</span>
                <button
                  type="button"
                  className="comp-copy-btn"
                  onClick={() => onCopy('https://luyaowo.github.io/exora-ui/llms.txt', 'llms.txt 地址')}
                >
                  复制入口
                </button>
              </div>
              <div className="bento-ai-links">
                <a href="llms.txt" target="_blank" rel="noreferrer">/llms.txt</a>
                <a href="tokens.json" target="_blank" rel="noreferrer">/tokens.json</a>
                <a href="DESIGN.md" target="_blank" rel="noreferrer">/DESIGN.md</a>
              </div>
            </div>
          </div>
          <button type="button" className="bento-card__foot" onClick={() => onNavigate('ai')}>
            <span>面向 AI 编程代理的静态设计规范端点</span>
            <span className="typo-mono">For AI ↗</span>
          </button>
        </div>
      </section>
    </div>
  );
};
