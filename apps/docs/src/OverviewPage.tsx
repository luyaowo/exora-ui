import React, { useEffect, useState } from 'react';
import { colorPalettes } from '@exora-ui/tokens';
import {
  HeartIcon,
  Home2Icon,
  RocketIcon,
  SearchIcon,
  Star2Icon,
} from '@exora-ui/icons';
import { Button, Slider, Switch } from '@exora-ui/react';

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
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const ACTS = [
  { id: 'grid', no: '01', en: 'Optical Grid', zh: '48×48 光学网格与几何平衡' },
  { id: 'color', no: '02', en: 'Perceptual Color', zh: 'H=220 色环推演与感官明度校准' },
  { id: 'radius', no: '03', en: 'Spatial Rhythm', zh: '8px 空间秩序与 7 级同心圆角' },
  { id: 'ergonomics', no: '04', en: 'Touch Ergonomics', zh: '48px 移动端触控力学与微动效' },
  { id: 'cosmic', no: '05', en: 'Cosmic Calm', zh: '轻盈清透与星际空状态叙事' },
] as const;

const GRID_ICONS = [
  { key: 'home', label: 'Home', Comp: Home2Icon },
  { key: 'search', label: 'Search', Comp: SearchIcon },
  { key: 'heart', label: 'Heart', Comp: HeartIcon },
  { key: 'star', label: 'Star', Comp: Star2Icon },
  { key: 'rocket', label: 'Rocket', Comp: RocketIcon },
];

const RADIUS_STOPS = [
  { label: '0', value: 0, name: 'None' },
  { label: '2', value: 2, name: 'XS' },
  { label: '4', value: 4, name: 'SM' },
  { label: '8', value: 8, name: 'MD' },
  { label: '12', value: 12, name: 'LG' },
  { label: '16', value: 16, name: 'XL' },
  { label: '28', value: 28, name: 'Pill' },
];

const COSMIC_ITEMS = [
  { key: 'rocket', label: 'Launch' },
  { key: 'bot', label: 'Assistant' },
  { key: 'data', label: 'Orbit' },
  { key: 'network', label: 'Planet' },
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
}) => {
  const initialAct = (() => {
    if (typeof window === 'undefined') return 0;
    const p = new URLSearchParams(window.location.search).get('act');
    const n = p ? Number(p) - 1 : 0;
    return Number.isInteger(n) && n >= 0 && n < ACTS.length ? n : 0;
  })();

  const [act, setAct] = useState(initialAct);

  // Act 1: Optical Grid state
  const [gridIconIdx, setGridIconIdx] = useState(0);
  const [gridOpacity, setGridOpacity] = useState(72);

  // Act 2: Perceptual Color state
  const [calibrated, setCalibrated] = useState(true);
  const [grayscale, setGrayscale] = useState(false);

  // Act 3: Spatial Radius state
  const [radiusPx, setRadiusPx] = useState(16);

  // Act 4: Touch Ergonomics state
  const [ergoOn, setErgoOn] = useState(true);
  const [ergoVal, setErgoVal] = useState(64);
  const [ergoLoading, setErgoLoading] = useState(false);

  // Act 5: Cosmic Calm state
  const [cosmicKey, setCosmicKey] = useState('rocket');

  // Keyboard navigation between acts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setAct((prev) => (prev + 1) % ACTS.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setAct((prev) => (prev - 1 + ACTS.length) % ACTS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentAct = ACTS[act];
  const ActiveGridIcon = GRID_ICONS[gridIconIdx].Comp;
  const innerRadius = Math.max(2, radiusPx - 8);

  return (
    <div className="exhibit-shell">
      {/* Main Centered Museum Stage */}
      <div className="exhibit-stage-wrap">
        <div className={`exhibit-canvas exhibit-canvas--${currentAct.id}`}>
          {/* ACT 01: 48x48 Optical Icon Grid Blueprint */}
          {act === 0 && (
            <div className="exhibit-art exhibit-grid-art">
              <div className="exhibit-blueprint-box">
                <svg
                  className="exhibit-keylines"
                  viewBox="0 0 240 240"
                  fill="none"
                  style={{ opacity: gridOpacity / 100 }}
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="exo-fine-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeOpacity="0.09" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="240" height="240" fill="url(#exo-fine-grid)" />
                  {/* Safe padding 4px -> 20px scaled */}
                  <rect x="20" y="20" width="200" height="200" stroke="var(--exo-color-primary)" strokeOpacity="0.28" strokeDasharray="3 3" strokeWidth="1" />
                  {/* Diagonals & axes */}
                  <line x1="0" y1="0" x2="240" y2="240" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.8" />
                  <line x1="240" y1="0" x2="0" y2="240" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.8" />
                  <line x1="120" y1="0" x2="120" y2="240" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.8" />
                  <line x1="0" y1="120" x2="240" y2="120" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.8" />
                  {/* Keyline Circle & Square & Rectangles */}
                  <circle cx="120" cy="120" r="95" stroke="var(--exo-color-primary)" strokeOpacity="0.45" strokeWidth="1" />
                  <rect x="35" y="35" width="170" height="170" rx="14" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
                  <rect x="20" y="45" width="200" height="150" rx="10" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
                  <rect x="45" y="20" width="150" height="200" rx="10" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
                  {/* Optical center marker */}
                  <circle cx="120" cy="120" r="3" fill="var(--exo-color-primary)" />
                </svg>

                <div className="exhibit-icon-hero" key={GRID_ICONS[gridIconIdx].key}>
                  <ActiveGridIcon size={144} />
                </div>

                <span className="exhibit-dim exhibit-dim--top">48 × 48 px · 4px safe inset</span>
                <span className="exhibit-dim exhibit-dim--bottom">3.6px optical stroke · currentColor</span>
              </div>
            </div>
          )}

          {/* ACT 02: H=220 Perceptual Color Calibration */}
          {act === 1 && (
            <div className={`exhibit-art exhibit-color-art ${grayscale ? 'is-gray' : ''}`}>
              <div className="exhibit-color-bars">
                {colorPalettes.map((pal) => {
                  const base = pal.steps.find((s) => s.isBase)!;
                  const lVal = calibrated ? pal.perceptualLAfter : pal.perceptualLBefore;
                  const activeAccent = pal.id === accent;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      className={`exhibit-color-col ${activeAccent ? 'is-selected' : ''}`}
                      onClick={() => onAccentChange(pal.id as AccentId)}
                    >
                      <span className="exhibit-color-l typo-mono">L{lVal}</span>
                      <div className="exhibit-color-bar-track">
                        <span
                          className="exhibit-color-bar"
                          style={{
                            height: `${Math.round(lVal * 2.2)}px`,
                            background: base.hex,
                          }}
                        />
                      </div>
                      <span className="exhibit-color-name">{pal.label.split(' ')[1]}</span>
                      <span className="exhibit-color-hex typo-mono">{base.hex}</span>
                    </button>
                  );
                })}
              </div>
              <div className="exhibit-color-baseline" aria-hidden="true">
                <span className="typo-mono">
                  {calibrated ? 'Perceptual Equilibrium · L49–L70' : 'Raw Hue Derivation · Unbalanced L48–L71'}
                </span>
              </div>
            </div>
          )}

          {/* ACT 03: Concentric Spatial Radius Blueprint */}
          {act === 2 && (
            <div className="exhibit-art exhibit-radius-art">
              <div className="exhibit-radius-blueprint">
                <div
                  className="exhibit-radius-outer"
                  style={{ borderRadius: `${radiusPx * 2.4}px` }}
                >
                  <div
                    className="exhibit-radius-mid"
                    style={{ borderRadius: `${Math.max(4, radiusPx * 2.4 - 18)}px` }}
                  >
                    <div
                      className="exhibit-radius-inner"
                      style={{ borderRadius: `${Math.max(2, radiusPx * 2.4 - 36)}px` }}
                    >
                      <span className="exhibit-radius-readout typo-mono">
                        R<sub>outer</sub> = {radiusPx}px
                      </span>
                      <span className="exhibit-radius-sub typo-mono">
                        R<sub>inner</sub> = max(2, R − 8) = {innerRadius}px
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ACT 04: 48px Mobile Touch Ergonomics */}
          {act === 3 && (
            <div className="exhibit-art exhibit-ergo-art">
              <div className="exhibit-ergo-card">
                <div className="exhibit-ergo-measure">
                  <span className="exhibit-callout typo-mono">48px touch target</span>
                  <Button
                    variant="primary"
                    size="lg"
                    pill
                    block
                    loading={ergoLoading}
                    onClick={() => {
                      setErgoLoading(true);
                      window.setTimeout(() => setErgoLoading(false), 900);
                    }}
                  >
                    {ergoLoading ? 'Calibrating…' : '轻触体验 48px 按压阻尼'}
                  </Button>
                </div>

                <div className="exhibit-ergo-row">
                  <div>
                    <div className="exhibit-ergo-title">弹簧阻尼开关</div>
                    <div className="typo-mono" style={{ fontSize: 11 }}>
                      cubic-bezier(0.34, 1.56, 0.64, 1)
                    </div>
                  </div>
                  <Switch checked={ergoOn} onChange={setErgoOn} aria-label="弹簧阻尼开关" />
                </div>

                <div className="exhibit-ergo-slider">
                  <div className="exhibit-ergo-row" style={{ marginBottom: 8 }}>
                    <span className="exhibit-ergo-title">连续进度反馈</span>
                    <span className="typo-mono">{ergoVal}%</span>
                  </div>
                  <Slider value={ergoVal} onChange={setErgoVal} />
                </div>
              </div>
            </div>
          )}

          {/* ACT 05: Cosmic Calm Orbital Exhibit */}
          {act === 4 && (
            <div className="exhibit-art exhibit-cosmic-art">
              <svg className="exhibit-orbits" viewBox="0 0 640 360" fill="none" aria-hidden="true">
                <ellipse
                  cx="320"
                  cy="184"
                  rx="240"
                  ry="88"
                  transform="rotate(-11 320 184)"
                  stroke="var(--exo-color-primary)"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
                <ellipse
                  cx="320"
                  cy="184"
                  rx="168"
                  ry="60"
                  transform="rotate(-11 320 184)"
                  stroke="var(--exo-color-primary)"
                  strokeOpacity="0.14"
                  strokeDasharray="4 5"
                  strokeWidth="1"
                />
                <circle cx="546" cy="140" r="4" fill="var(--exo-color-primary)" fillOpacity="0.55" />
                <circle cx="104" cy="222" r="3" fill="#1FCCAA" fillOpacity="0.6" />
              </svg>
              <div className="exhibit-cosmic-float" key={cosmicKey}>
                <img src={`empty-states/${cosmicKey}.svg`} alt={cosmicKey} width={164} height={164} />
              </div>
              <div className="exhibit-cosmic-quote">
                空状态不必冰冷，20 套星际插画让等待保持轻盈
              </div>
            </div>
          )}
        </div>

        {/* Single Minimal Interactive Control Strip Beneath the Canvas */}
        <div className="exhibit-controls">
          {act === 0 && (
            <>
              <div className="exhibit-slider-control">
                <span className="typo-mono">Grid</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={gridOpacity}
                  onChange={(e) => setGridOpacity(Number(e.target.value))}
                />
                <span className="typo-mono">{gridOpacity}%</span>
              </div>
              <div className="exhibit-pills">
                {GRID_ICONS.map((ic, idx) => (
                  <button
                    key={ic.key}
                    type="button"
                    className={`exhibit-pill ${gridIconIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setGridIconIdx(idx)}
                  >
                    {ic.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {act === 1 && (
            <>
              <div className="exhibit-pills">
                <button
                  type="button"
                  className={`exhibit-pill ${!calibrated ? 'is-active' : ''}`}
                  onClick={() => setCalibrated(false)}
                >
                  校准前 Before
                </button>
                <button
                  type="button"
                  className={`exhibit-pill ${calibrated ? 'is-active' : ''}`}
                  onClick={() => setCalibrated(true)}
                >
                  校准后 After
                </button>
              </div>
              <div className="exhibit-pills">
                <button
                  type="button"
                  className={`exhibit-pill ${grayscale ? 'is-active' : ''}`}
                  onClick={() => setGrayscale((v) => !v)}
                >
                  {grayscale ? '恢复彩色' : '灰阶明度视图'}
                </button>
              </div>
            </>
          )}

          {act === 2 && (
            <>
              <div className="exhibit-slider-control">
                <span className="typo-mono">Radius</span>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={radiusPx}
                  onChange={(e) => setRadiusPx(Number(e.target.value))}
                />
                <span className="typo-mono">{radiusPx}px</span>
              </div>
              <div className="exhibit-pills">
                {RADIUS_STOPS.filter((s) => [4, 8, 12, 16, 28].includes(s.value)).map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={`exhibit-pill ${radiusPx === s.value ? 'is-active' : ''}`}
                    onClick={() => setRadiusPx(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {act === 3 && (
            <>
              <div className="exhibit-pills">
                {colorPalettes.map((pal) => {
                  const hex = pal.steps.find((s) => s.isBase)!.hex;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      className={`exhibit-pill ${accent === pal.id ? 'is-active' : ''}`}
                      onClick={() => onAccentChange(pal.id as AccentId)}
                    >
                      <i className="bento-accent-dot" style={{ background: hex, display: 'inline-block', marginRight: 6 }} />
                      {pal.label.split(' ')[1]}
                    </button>
                  );
                })}
              </div>
              <button type="button" className="exhibit-enter-link" onClick={() => onNavigate('components')}>
                进入 35 个组件 →
              </button>
            </>
          )}

          {act === 4 && (
            <>
              <div className="exhibit-pills">
                {COSMIC_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`exhibit-pill ${cosmicKey === item.key ? 'is-active' : ''}`}
                    onClick={() => setCosmicKey(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button type="button" className="exhibit-enter-link" onClick={() => onNavigate('components')}>
                浏览全部 20 套插画 →
              </button>
            </>
          )}
        </div>

        {/* Bottom Quiet Editorial Act Bar (01 / 05 + Philosophy Caption) */}
        <div className="exhibit-footer">
          <div className="exhibit-counter">
            <span className="exhibit-counter__num typo-mono">
              {currentAct.no} / 0{ACTS.length}
            </span>
            <span className="exhibit-counter__sep" />
            <span className="exhibit-counter__title">{currentAct.zh}</span>
          </div>

          <div className="exhibit-nav-btns">
            <button
              type="button"
              className="exhibit-step-btn"
              aria-label="上一幕"
              onClick={() => setAct((prev) => (prev - 1 + ACTS.length) % ACTS.length)}
            >
              ←
            </button>
            <button
              type="button"
              className="exhibit-step-btn"
              aria-label="下一幕"
              onClick={() => setAct((prev) => (prev + 1) % ACTS.length)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Right Edge Vertical Dot Indicator (Museum Rail) */}
      <nav className="exhibit-rail" aria-label="设计哲学展幕切换">
        {ACTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.no} ${item.zh}`}
            title={`${item.no} · ${item.zh}`}
            className={`exhibit-rail__dot ${act === idx ? 'is-active' : ''}`}
            onClick={() => setAct(idx)}
          />
        ))}
      </nav>
    </div>
  );
};
