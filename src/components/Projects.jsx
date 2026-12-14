import { useEffect, useMemo, useState } from 'react';
import { prefersReducedMotion } from '../lib/navigate';
import { projectFilters, projects } from '../data/content';
import Icon from './Icons';
import { SectionHead } from './About';

/** Abstract, theme-aware preview art per project (replace with real screenshots anytime). */
function Art({ kind }) {
  const common = { viewBox: '0 0 400 240', 'aria-hidden': true, preserveAspectRatio: 'xMidYMid slice' };
  const defs = (
    <defs>
      <linearGradient id={`ag-${kind}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e6cb8e" />
        <stop offset="1" stopColor="#e6cb8e" />
      </linearGradient>
    </defs>
  );
  const stroke = `url(#ag-${kind})`;
  switch (kind) {
    case 'wallet':
      return (
        <svg {...common}>
          {defs}
          <rect x="120" y="36" width="160" height="168" rx="26" fill="rgba(255,255,255,.04)" stroke={stroke} strokeWidth="2" />
          <rect x="138" y="58" width="124" height="62" rx="14" fill={stroke} opacity=".9" />
          <circle cx="156" cy="78" r="7" fill="#fff" opacity=".85" />
          <rect x="172" y="74" width="60" height="8" rx="4" fill="#fff" opacity=".5" />
          <rect x="148" y="100" width="50" height="6" rx="3" fill="#fff" opacity=".55" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="152" cy={146 + i * 20} r="6" fill={stroke} opacity=".8" />
              <rect x="166" y={142 + i * 20} width={70 - i * 12} height="7" rx="3.5" fill="currentColor" opacity=".35" />
              <rect x="240" y={142 + i * 20} width="22" height="7" rx="3.5" fill="currentColor" opacity=".2" />
            </g>
          ))}
          <path d="M296 70c20 0 34 14 34 34M300 54c30 0 54 24 54 54" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity=".6" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          {defs}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={96 + i * 70} cy={70 + (i % 2) * 90} r="26" fill="rgba(255,255,255,.04)" stroke="currentColor" strokeOpacity=".18" strokeWidth="1.5" />
          ))}
          <circle cx="206" cy="118" r="52" fill="rgba(255,255,255,.03)" stroke={stroke} strokeWidth="3" />
          <path d="m243 156 36 36" stroke={stroke} strokeWidth="9" strokeLinecap="round" />
          <circle cx="206" cy="108" r="14" fill="none" stroke={stroke} strokeWidth="2.5" />
          <path d="M180 142c4-16 48-16 52 0" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 40l22 0M60 40l0 22M340 200l-22 0M340 200l0-22" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          {defs}
          <path d="M200 30 120 62v52c0 50 34 86 80 104 46-18 80-54 80-104V62l-80-32Z" fill="rgba(255,255,255,.04)" stroke={stroke} strokeWidth="3" />
          <path d="M200 58 148 79v36c0 33 22 58 52 72 30-14 52-39 52-72V79l-52-21Z" fill={stroke} opacity=".16" />
          <path d="m174 118 20 20 34-40" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {[[60, 60], [340, 90], [70, 180], [330, 190]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill={stroke} />
              <path d={`M${x} ${y} L200 120`} stroke="currentColor" strokeOpacity=".12" strokeWidth="1" strokeDasharray="3 5" />
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg {...common}>
          {defs}
          <circle cx="200" cy="120" r="84" fill={stroke} opacity=".08" />
          <path d="M200 64c-10 20-24 28-24 48a24 24 0 0 0 48 0c0-20-14-28-24-48Z" fill={stroke} opacity=".9" />
          <rect x="176" y="148" width="48" height="52" rx="8" fill="rgba(255,255,255,.05)" stroke={stroke} strokeWidth="2.5" />
          <path d="M200 148v-8" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M60 205h280" stroke="currentColor" strokeOpacity=".18" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(projects[0].id);
  const [auto, setAuto] = useState(!prefersReducedMotion());
  const [paused, setPaused] = useState(false);
  const shown = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter],
  );
  const active = shown.find((p) => p.id === activeId) || shown[0];

  useEffect(() => {
    if (!auto || paused || shown.length < 2) return;
    const t = setTimeout(() => {
      const i = shown.findIndex((p) => p.id === active.id);
      setActiveId(shown[(i + 1) % shown.length].id);
    }, 6000);
    return () => clearTimeout(t);
  }, [auto, paused, shown, active.id]);

  const pick = (id) => { setAuto(false); setActiveId(id); };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead
          id="projects-title"
          eyebrow="Projects"
          title="Projects"
          lead="Flutter apps with Laravel or Firebase behind them."
        />

        <div className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button key={f} className={`filter ${filter === f ? 'is-active' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <ul className="showcase__list">
            {shown.map((p) => (
              <li key={p.id}>
                <button
                  className={`showcase__item ${p.id === active.id ? 'is-active' : ''} ${auto && !paused && p.id === active.id ? 'is-playing' : ''}`}
                  aria-pressed={p.id === active.id}
                  onClick={() => pick(p.id)}
                  onMouseEnter={() => setActiveId(p.id)}
                  data-cursor
                >
                  <strong>{p.title}</strong>
                  <span>{p.kind}</span>
                  <i aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <article className="showcase__panel" key={active.id} aria-live="polite">
            <div className="showcase__art"><Art kind={active.art} /></div>
            <div className="showcase__body">
              <p className="showcase__kind">{active.kind}</p>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>
              <ul className="t-tags">
                {active.tags.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
              <div className="showcase__links">
                {active.links.map((l, i) => (
                  <a key={l.href} className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} <Icon name="arrowUpRight" size={18} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
