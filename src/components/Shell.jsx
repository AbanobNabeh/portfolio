import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { NAV_EVENT, prefersReducedMotion, scrollToSection } from '../lib/navigate';
import { site } from '../data/content';

/** Brand monogram: AN drawn as a single glowing stroke. */
export function Monogram({ draw = false, className = '' }) {
  return (
    <svg className={`monogram ${draw ? 'is-drawing' : ''} ${className}`} viewBox="0 0 120 80" role="img" aria-label="AN">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6cb8e" />
          <stop offset="1" stopColor="#e6cb8e" />
        </linearGradient>
      </defs>
      <path
        pathLength="1"
        d="M10 68 L34 12 L58 68 M19 48 H49 M72 68 V12 L108 68 V12"
        fill="none"
        stroke="url(#mg)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Fits a line of text to a target width (and a max height) once fonts are ready. */
function useFitLines(containerRef, deps) {
  useEffect(() => {
    const fit = () => {
      const root = containerRef.current;
      if (!root) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      root.querySelectorAll('[data-fit]').forEach((line) => {
        line.style.fontSize = '100px';
        const w = line.offsetWidth || 1;
        const bySize = (vw * 0.9 * 100) / w;
        const byHeight = vh * 0.29;
        line.style.fontSize = `${Math.min(bySize, byHeight).toFixed(1)}px`;
      });
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Cinematic loader: the name streams in from the right, letter by letter, filling the
 * whole screen. Then the screen splits open like curtains to reveal the site.
 */
export function Loader({ onReveal, onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef(null);
  const imgReady = useRef(false);
  const startedAt = useRef(0);
  useFitLines(rootRef, []);

  useEffect(() => {
    document.body.classList.add('is-locked');
    startedAt.current = performance.now();
    const img = new Image();
    img.src = asset('/images/cutout.webp');
    const mark = () => (imgReady.current = true);
    if (img.decode) img.decode().then(mark, mark);
    else img.onload = img.onerror = mark;

    const minMs = prefersReducedMotion() ? 400 : 2600;
    let raf;
    const tick = (now) => {
      const el = now - startedAt.current;
      const t = Math.min(1, el / minMs);
      setPct(Math.min(imgReady.current ? 100 : 96, Math.round((1 - Math.pow(1 - t, 3)) * 100)));
      if ((t >= 1 && imgReady.current) || el > 7000) {
        setPct(100);
        setLeaving(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    onReveal();
    const t = setTimeout(
      () => {
        document.body.classList.remove('is-locked');
        onDone();
      },
      prefersReducedMotion() ? 60 : 1250,
    );
    return () => clearTimeout(t);
  }, [leaving, onReveal, onDone]);

  const lines = site.name.toUpperCase().split(' ');
  let n = 0;
  const half = (hidden) => (
    <div className="loader__half" aria-hidden={hidden ? 'true' : undefined}>
      <div className="loader__words">
        {lines.map((word) => (
          <span key={word} className="loader__line" data-fit>
            {[...word].map((ch) => (
              <span key={n} className="loader__ch" style={{ '--i': n++ }}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );

  // Render the word twice (top/bottom halves) so the split reveal carries the letters with it.
  n = 0;
  const top = half(false);
  n = 0;
  const bottom = half(true);

  return (
    <div
      ref={rootRef}
      className={`loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${site.name}`}
    >
      <img className="loader__logo" src={asset('/images/logo.png')} alt="" width="120" height="120" />
      <div className="loader__panel loader__panel--top">{top}</div>
      <div className="loader__panel loader__panel--bottom">{bottom}</div>
      <div className="loader__meta" aria-hidden="true">
        <span className="loader__bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
        <span className="loader__pct">{String(pct).padStart(3, '0')}</span>
      </div>
    </div>
  );
}

/** Page-transition veil. Plays a sweep, jumps to the section behind it, then lifts. */
export function Veil() {
  const [phase, setPhase] = useState('idle'); // idle | in | out
  const busy = useRef(false);

  useEffect(() => {
    const onNav = (e) => {
      const id = e.detail.id;
      if (busy.current) return;
      if (prefersReducedMotion()) {
        scrollToSection(id, 'instant');
        return;
      }
      busy.current = true;
      setPhase('in');
      setTimeout(() => {
        scrollToSection(id, 'instant');
        setPhase('out');
        setTimeout(() => {
          setPhase('idle');
          busy.current = false;
        }, 560);
      }, 520);
    };
    window.addEventListener(NAV_EVENT, onNav);
    return () => window.removeEventListener(NAV_EVENT, onNav);
  }, []);

  return (
    <div className={`veil veil--${phase}`} aria-hidden="true">
      <span className="veil__panel" />
      <span className="veil__mark"><img src={asset('/images/logo-sm.png')} alt="" /></span>
    </div>
  );
}

/** Soft custom cursor for fine pointers only. */
export function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || prefersReducedMotion()) return;
    document.body.classList.add('has-cursor');

    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e) => {
      const hot = e.target.closest?.('a, button, input, textarea, [data-cursor]');
      ring.current?.classList.toggle('is-hot', !!hot);
    };
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/** Floating ambient particles on a single lightweight canvas. */
export function Particles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pts = [];
    const mouse = { x: 0.5, y: 0.5 };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(24, (w * h) / 26000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.4,
        vy: -(Math.random() * 0.18 + 0.04),
        vx: (Math.random() - 0.5) * 0.08,
        a: Math.random() * 0.5 + 0.15,
        z: Math.random() * 0.8 + 0.2,
        v: Math.random() > 0.55,
      }));
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.dataset.theme === 'light';
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        const ox = (mouse.x - 0.5) * 22 * p.z;
        const oy = (mouse.y - 0.5) * 22 * p.z;
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, p.r, 0, Math.PI * 2);
        const c = p.v ? '241,236,230' : '241,236,230';
        ctx.fillStyle = `rgba(${c},${light ? p.a * 0.7 : p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
