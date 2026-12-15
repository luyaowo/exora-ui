import React, { useEffect, useState } from 'react';

const SITE_BASE = 'https://luyaowo.github.io/exora-ui';

const TOC = [
  { id: 'ai-endpoints', no: '01', label: '纯静态 AI 端点' },
  { id: 'ai-prompts', no: '02', label: '代理提示词模板' },
  { id: 'ai-guardrails', no: '03', label: '规范红线约束' },
];

const ENDPOINTS = [
  {
    file: 'llms.txt',
    title: 'LLM 总入口索引',
    desc: '供 Claude Code / Cursor / Antigravity 一次读取的极简全站目录、包名与导入示例。',
  },
  {
    file: 'DESIGN.md',
    title: 'Exora UI 设计宪法',
    desc: '完整视觉定位、触控热区高度、字阶、圆角与 35 个组件清单，适合作为项目级系统约束。',
  },
  {
    file: 'tokens.json',
    title: 'W3C DTCG 令牌表',
    desc: '符合 W3C DTCG 2025.10 规范的结构化 JSON，包含全部 60 个色彩令牌、字阶、间距与圆角。',
  },
];

const PROMPT_SNIPPET = `请先阅读 ${SITE_BASE}/DESIGN.md 与 ${SITE_BASE}/tokens.json，严格遵循 Exora UI 的移动端设计规范：
1. 仅使用 --exo-* 语义 CSS 变量，禁止硬编码颜色和圆角；
2. 优先复用 @exora-ui/react 组件与 @exora-ui/icons 图标；
3. 确保移动端触控高度（按钮 40–48px、输入框 44px、导航栏 48px）与 Light/Dark 双主题完整适配。`;

const GUARDRAILS = [
  { code: 'EXO-01', rule: '禁止在组件内硬编码色值，统一消费 --exo-color-* / --exo-text-* / --exo-surface-* 语义令牌。' },
  { code: 'EXO-02', rule: '移动端核心可点击区域高度不低于 40px（主按钮 48px、输入框 44px、TabBar 56px）。' },
  { code: 'EXO-03', rule: '单色功能图标必须使用 currentColor，禁止写入固定深色 Hex 导致 Dark Mode 失效。' },
  { code: 'EXO-04', rule: '正文字号锁定 14px–15px，辅助标签不低于 12px，行高遵循 4px 栅格步进。' },
  { code: 'EXO-05', rule: '切换主题只需操作 html[data-theme] 与 html[data-accent]，无需额外运行时 Context。' },
];

export const ForAiPage: React.FC<{ onCopy: (text: string, label: string) => void }> = ({ onCopy }) => {
  const [active, setActive] = useState(TOC[0].id);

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

  return (
    <div className="spec-layout">
      <aside className="spec-toc" aria-label="AI 协同目录">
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
        <section id="ai-endpoints" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">01</span>
            <h2>纯静态 AI 端点</h2>
            <p>
              每次构建都会从 <code>packages/tokens</code> 与 <code>packages/icons</code> 自动生成零漂移静态文档，可直接喂给任意 AI 编程代理或设计工具。
            </p>
          </header>

          <div className="spec-plate spec-plate--table">
            {ENDPOINTS.map((ep) => {
              const url = `${SITE_BASE}/${ep.file}`;
              return (
                <div key={ep.file} className="ai-ep-row">
                  <div>
                    <div className="ai-ep-title">
                      <code>/{ep.file}</code>
                      <span>{ep.title}</span>
                    </div>
                    <div className="ai-ep-desc">{ep.desc}</div>
                  </div>
                  <div className="ai-ep-actions">
                    <button
                      type="button"
                      className="comp-copy-btn"
                      onClick={() => onCopy(url, ep.file)}
                    >
                      复制链接
                    </button>
                    <a className="comp-copy-btn" href={ep.file} target="_blank" rel="noreferrer">
                      查看 ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="ai-prompts" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">02</span>
            <h2>给 AI 代理的提示词模板</h2>
            <p>
              在 Claude Code、Cursor 或 Antigravity 中直接粘贴下方约束，让模型按 Exora UI 的令牌、间距与移动端触控规范生成页面。
            </p>
          </header>

          <div className="comp-block-head">
            <span>System / Task Prompt</span>
            <button
              type="button"
              className="comp-copy-btn"
              onClick={() => onCopy(PROMPT_SNIPPET, 'AI 提示词')}
            >
              复制提示词
            </button>
          </div>
          <pre className="code-block">{PROMPT_SNIPPET}</pre>
        </section>

        <section id="ai-guardrails" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">03</span>
            <h2>核心规范红线</h2>
            <p>
              保持 AI 生成界面与设计稿一致的 5 条底层约束。
            </p>
          </header>

          <div className="spec-plate spec-plate--table">
            {GUARDRAILS.map((g) => (
              <div key={g.code} className="ai-rule-row">
                <span className="typo-mono color-sem-token">{g.code}</span>
                <span className="ai-rule-text">{g.rule}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
