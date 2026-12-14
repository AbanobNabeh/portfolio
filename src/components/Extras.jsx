import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { heroRoles, stats, whatIDo } from '../data/content';
import { prefersReducedMotion } from '../lib/navigate';
import { useReveal } from '../hooks/hooks';

/** Types the roles one after another, then deletes them. */
export function TypeRole({ run = true }) {
  const [text, setText] = useState(prefersReducedMotion() ? heroRoles[0] : '');
  useEffect(() => {
    if (prefersReducedMotion() || !run) return;
    let i = 0, n = 0, del = false, t;
    const tick = () => {
      const word = heroRoles[i];
      n += del ? -1 : 1;
      setText(word.slice(0, n));
      let wait = del ? 35 : 75;
      if (!del && n === word.length) { del = true; wait = 1500; }
      else if (del && n === 0) { del = false; i = (i + 1) % heroRoles.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 1500);
    return () => clearTimeout(t);
  }, [run]);
  return (
    <p className="typerole" aria-label={heroRoles.join(', ')}>
      <span className="typerole__code" aria-hidden="true">&lt;</span>
      <span aria-hidden="true">{text}</span>
      <span className="typerole__caret" aria-hidden="true" />
      <span className="typerole__code" aria-hidden="true">/&gt;</span>
    </p>
  );
}

function Count({ to, suffix, run }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) { setV(to); return; }
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v}{suffix}</>;
}

/** Numbers that count up once when scrolled into view. */
export function Stats() {
  const [ref, shown] = useReveal({ threshold: 0.4 });
  return (
    <section className="stats" aria-label="At a glance">
      <ul className="stats__list" ref={ref}>
        {stats.map((s) => (
          <li key={s.label}>
            <strong><Count to={s.value} suffix={s.suffix} run={shown} /></strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Slow, endless strip of the tools used. Pauses on hover. */
export function Marquee() {
  const items = [...new Set(whatIDo.flatMap((g) => g.tags))];
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden ? 'true' : undefined}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </div>
  );
}

/** The real logo, on a dark tile so it reads in both themes. */
export function Logo({ size = 34, className = '' }) {
  return (
    <span className={`logo-tile ${className}`} style={{ '--s': `${size}px` }}>
      <img src={asset('/images/logo-sm.png')} alt="" width={size} height={size} draggable="false" />
    </span>
  );
}

/** Thin reading-progress line at the top of the page. */
export function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="scrollbar" aria-hidden="true" />;
}
