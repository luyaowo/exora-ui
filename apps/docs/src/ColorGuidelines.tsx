import React, { useEffect, useState } from 'react';
import { colorPalettes, neutralColors } from '@exora-ui/tokens';
import { Badge, Button, Chip, Switch } from '@exora-ui/react';
import { CheckIcon } from '@exora-ui/icons';
import { hexContrastRatio, type AccentId } from './OverviewPage';

const TOC = [
  { id: 'color-chain', no: '01', label: '令牌链路与换肤' },
  { id: 'color-hue', no: '02', label: '色环推演' },
  { id: 'color-lightness', no: '03', label: '感官明度校准' },
  { id: 'color-ramps', no: '04', label: '9 阶功能色板' },
  { id: 'color-neutrals', no: '05', label: '中性色与语义' },
];

const HUE_RELATIONS = [
  { name: '同类色', angle: '±15°', note: '同色相微调，用于品牌渐变与柔和过渡', colors: ['#3072F6', '#3041F6', '#30A3F6'] },
  { name: '类似色', angle: '±30°', note: '柔和延展，用于图表与多维标签辅助', colors: ['#3072F6', '#5830F6', '#30D4F6'] },
  { name: '邻近色', angle: '±60°', note: '导出成功态 Mint Green (#1FCCAA)', colors: ['#3072F6', '#A030F6', '#1FCCAA'] },
  { name: '对比色', angle: '±120°', note: '导出危险态 Coral Red (#FF4E3A)', colors: ['#3072F6', '#FF4E3A', '#6AE630'] },
  { name: '互补色', angle: '±180°', note: '导出提醒态 Orange (#FF8201) 与 Yellow (#F6B430)', colors: ['#3072F6', '#F6B430', '#FF8201'] },
];

const SEMANTIC_PAIRS = [
  { token: '--exo-color-primary', role: '品牌主色 / 激活态', light: '#3072F6', dark: '#588CF5' },
  { token: '--exo-color-success', role: '成功 / 正向反馈', light: '#1FCCAA', dark: '#45D6BA' },
  { token: '--exo-color-warning', role: '提醒 / 警示横幅', light: '#FF8201', dark: '#FF9B33' },
  { token: '--exo-color-danger', role: '危险 / 报错校验', light: '#FF4E3A', dark: '#FF7363' },
  { token: '--exo-surface-page', role: '移动端页面底色', light: '#F5F5F5', dark: '#111214' },
  { token: '--exo-surface-card', role: '卡片与浮层表面', light: '#FFFFFF', dark: '#1B1D21' },
];

export interface ColorGuidelinesProps {
  accent: AccentId;
  onAccentChange: (accent: AccentId) => void;
  onCopy: (text: string, label: string) => void;
}

export const ColorGuidelines: React.FC<ColorGuidelinesProps> = ({
  accent,
  onAccentChange,
  onCopy,
}) => {
  const [active, setActive] = useState(TOC[0].id);
  const [demoSwitch, setDemoSwitch] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-18% 0px -70% 0px' }
    );
    for (const t of TOC) {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const pal = colorPalettes.find((p) => p.id === accent) ?? colorPalettes[0];
  const step6 = pal.steps.find((s) => s.step === 6)!;
  const step1 = pal.steps.find((s) => s.step === 1)!;
  const step7 = pal.steps.find((s) => s.step === 7)!;
  const wcagWhite = hexContrastRatio(step6.hex, '#FFFFFF');
  const wcagInk = hexContrastRatio(step6.hex, '#18191A');

  return (
    <div className="spec-layout">
      <aside className="spec-toc" aria-label="色彩规范目录">
        <div className="spec-toc__label">目录</div>
        {TOC.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`spec-toc__item ${active === t.id ? 'is-active' : ''}`}
            onClick={() => jump(t.id)}
          >
            <span className="spec-toc__no">{t.no}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </aside>

      <div className="spec-article">
        {/* 01 令牌链路与实时换肤 */}
        <section id="color-chain" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">01</span>
            <h2>令牌链路与实时换肤</h2>
            <p>
              所有组件只消费语义变量（<code>--exo-color-*</code>），不直接写死 Hex。切换下方 5 套校准色中的任意一组，全站与手机模拟器会沿 <code>Raw → Semantic → Component</code> 链路瞬间换肤。
            </p>
          </header>

          <div className="spec-plate">
            <div className="token-chain-toolbar">
              <div className="bento-accent-bar" role="radiogroup" aria-label="选择主题主色">
                {colorPalettes.map((p) => {
                  const hex = p.steps.find((s) => s.isBase)!.hex;
                  const on = p.id === accent;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      className={`bento-accent-pill ${on ? 'is-active' : ''}`}
                      onClick={() => onAccentChange(p.id as AccentId)}
                    >
                      <span className="bento-accent-dot" style={{ background: hex }} />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="token-chain-wcag">
                <span className="typo-mono">{step6.hex}</span>
                <span className={`wcag-pill ${wcagWhite >= 4.5 ? 'is-pass' : 'is-warn'}`}>
                  白字 {wcagWhite.toFixed(2)}:1 {wcagWhite >= 7 ? 'AAA' : wcagWhite >= 4.5 ? 'AA' : '大字'}
                </span>
                <span className={`wcag-pill ${wcagInk >= 4.5 ? 'is-pass' : 'is-warn'}`}>
                  墨字 {wcagInk.toFixed(2)}:1 {wcagInk >= 7 ? 'AAA' : wcagInk >= 4.5 ? 'AA' : '大字'}
                </span>
              </div>
            </div>

            <div className="token-chain-cols">
              <div className="token-chain-box">
                <div className="token-chain-box__head">
                  <span>Raw Scale</span>
                  <span className="typo-mono">→</span>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step6.hex }} />
                  <div>
                    <div className="typo-mono">{step6.token}</div>
                    <span>{step6.hex}</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step7.hex }} />
                  <div>
                    <div className="typo-mono">{step7.token}</div>
                    <span>{step7.hex}</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step1.hex }} />
                  <div>
                    <div className="typo-mono">{step1.token}</div>
                    <span>{step1.hex}</span>
                  </div>
                </div>
              </div>

              <div className="token-chain-box is-focus">
                <div className="token-chain-box__head">
                  <span>Semantic</span>
                  <span className="typo-mono">→</span>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step6.hex }} />
                  <div>
                    <div className="typo-mono">--exo-color-primary</div>
                    <span>主按钮 / 激活图标</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step7.hex }} />
                  <div>
                    <div className="typo-mono">--exo-color-primary-active</div>
                    <span>按压态 / 深色强调</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step1.hex }} />
                  <div>
                    <div className="typo-mono">--exo-color-primary-soft</div>
                    <span>浅底标签 / 选中背景</span>
                  </div>
                </div>
              </div>

              <div className="token-chain-box">
                <div className="token-chain-box__head">
                  <span>Component</span>
                  <span className="typo-mono">35</span>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step6.hex }} />
                  <div>
                    <div className="typo-mono">.exo-btn--primary</div>
                    <span>var(--exo-color-primary)</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step6.hex }} />
                  <div>
                    <div className="typo-mono">.exo-switch[checked]</div>
                    <span>var(--exo-color-primary)</span>
                  </div>
                </div>
                <div className="token-chain-item">
                  <i style={{ background: step1.hex }} />
                  <div>
                    <div className="typo-mono">.exo-chip--selected</div>
                    <span>var(--exo-color-primary-soft)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="token-chain-live">
              <Button variant="primary" size="sm" pill>主按钮预览</Button>
              <Button variant="secondary" size="sm" pill>浅底按钮</Button>
              <Chip selected icon={<CheckIcon size={13} />}>已选胶囊</Chip>
              <Switch checked={demoSwitch} onChange={setDemoSwitch} aria-label="令牌联动开关" />
              <Badge tone="brand">Active</Badge>
            </div>
          </div>
        </section>

        {/* 02 色环推演 */}
        <section id="color-hue" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">02</span>
            <h2>色环关键色推演</h2>
            <p>
              以品牌蓝 <code>#3072F6 (H=220)</code> 为原点，沿色相环按几何角度提取功能色候选，确保整套系统的成功、警示与危险色具备统一秩序。
            </p>
          </header>

          <div className="spec-plate spec-plate--table">
            {HUE_RELATIONS.map((rel) => (
              <div key={rel.name} className="color-hue-row">
                <div className="color-hue-meta">
                  <span className="color-hue-name">{rel.name}</span>
                  <span className="typo-mono">{rel.angle}</span>
                </div>
                <div className="color-hue-dots">
                  {rel.colors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className="color-hue-dot"
                      style={{ background: hex }}
                      title={`点击复制 ${hex}`}
                      onClick={() => onCopy(hex, hex)}
                    />
                  ))}
                </div>
                <div className="color-hue-note">{rel.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 感官明度校准 */}
        <section id="color-lightness" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">03</span>
            <h2>感官明度校准</h2>
            <p>
              纯数学色相推导出的颜色在人眼亮度上并不均衡。将初选色去饱和度观察灰阶后，修正绿色过亮（71 → 58）与红色偏暗（48 → 51），使 5 组功能色并列时视觉权重一致。
            </p>
          </header>

          <div className="spec-plate">
            <div className="color-cal-grid">
              {colorPalettes.map((p) => {
                const base = p.steps.find((s) => s.isBase)!;
                const changed = p.perceptualLBefore !== p.perceptualLAfter;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className="color-cal-item"
                    onClick={() => onCopy(base.hex, `${p.label} (${base.hex})`)}
                  >
                    <span className="color-cal-swatch" style={{ background: base.hex }}>
                      L{p.perceptualLAfter}
                    </span>
                    <span className="color-cal-name">{p.label}</span>
                    <span className={`typo-mono ${changed ? 'is-shifted' : ''}`}>
                      {changed ? `${p.perceptualLBefore} → ${p.perceptualLAfter}` : `L${p.perceptualLAfter} 基准`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04 9 阶功能色板 */}
        <section id="color-ramps" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">04</span>
            <h2>9 阶功能色板</h2>
            <p>
              Step 6 为各色系 Normal 基准色；Step 1–5 面向浅底填充、悬浮与标签背景；Step 7–9 面向按压态与深色文字强调。点击任意色阶即可复制 Hex。
            </p>
          </header>

          <div className="color-ramps-grid">
            {colorPalettes.map((p) => (
              <div key={p.id} className="color-ramp-strip">
                <div className="color-ramp-head">
                  <span className="color-ramp-title">{p.label}</span>
                  <span className="color-ramp-role">{p.role}</span>
                </div>
                <div className="color-ramp-steps">
                  {p.steps.map((s) => {
                    const darkText = s.step <= 4 || (p.id === 'yellow' && s.step <= 5);
                    return (
                      <button
                        key={s.name}
                        type="button"
                        className={`color-step-btn ${s.isBase ? 'is-base' : ''}`}
                        style={{
                          background: s.hex,
                          color: darkText ? '#18191A' : '#FFFFFF',
                        }}
                        title={`点击复制 ${s.token}: ${s.hex}`}
                        onClick={() => onCopy(s.hex, `${s.name} (${s.hex})`)}
                      >
                        <span>{s.step}{s.isBase ? ' · Base' : ''}</span>
                        <span>{s.hex}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 中性色与语义映射 */}
        <section id="color-neutrals" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">05</span>
            <h2>中性色与明暗语义映射</h2>
            <p>
              文字与边框严格区分 5 级灰阶（Font1–Font5），并通过语义 CSS Variables 在浅色与暗黑模式之间平滑切换。
            </p>
          </header>

          <div className="spec-rule">
            <h3>中性色与文字阶梯</h3>
            <div className="spec-plate spec-plate--table">
              {neutralColors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className="color-neutral-row"
                  onClick={() => onCopy(c.hex, `${c.name} (${c.hex})`)}
                >
                  <span className="color-neutral-chip" style={{ background: c.hex }} />
                  <span className="color-neutral-name">{c.name}</span>
                  <span className="typo-mono">{c.hex}</span>
                  <span className="color-neutral-usage">{c.usage}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="spec-rule">
            <h3>Light / Dark 语义映射</h3>
            <div className="spec-plate spec-plate--table">
              {SEMANTIC_PAIRS.map((row) => (
                <div key={row.token} className="color-sem-row">
                  <span className="typo-mono color-sem-token">{row.token}</span>
                  <span className="color-sem-role">{row.role}</span>
                  <span className="color-sem-pair">
                    <span className="color-sem-pill">
                      <i style={{ background: row.light }} />
                      {row.light}
                    </span>
                    <span className="color-sem-pill">
                      <i style={{ background: row.dark }} />
                      {row.dark}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
