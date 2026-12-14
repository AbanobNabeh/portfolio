import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { site, socials } from '../data/content';
import { useParallax } from '../hooks/hooks';
import { anchorClick, prefersReducedMotion } from '../lib/navigate';
import Icon from './Icons';
import { TypeRole } from './Extras';

/**
 * Replaceable portrait component.
 * Swap `src` for any image; if it fails to load, a tasteful AN placeholder is shown instead.
 */
export function Portrait({ src, srcSmall, fallbackSrc, alt, position = '55% 18%', priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`portrait-placeholder ${className}`} role="img" aria-label={`${alt} (photo placeholder)`}>
        <span>{site.initials}</span>
      </div>
    );
  }

  return (
    <picture>
      <source type="image/webp" srcSet={`${srcSmall} 614w, ${src} 1227w`} sizes="(max-width: 700px) 80vw, 520px" />
      <img
        className={className}
        src={fallbackSrc}
        alt={alt}
        width="1227"
        height="1281"
        decoding={priority ? 'sync' : 'async'}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ objectPosition: position }}
        onError={() => setFailed(true)}
        draggable="false"
      />
    </picture>
  );
}

const HINT =
  typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches ? 'Touch the portrait' : 'Move your cursor over me';

export default function Hero({ ready }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cutRef = useRef(null);
  const [touched, setTouched] = useState(false);
  useParallax(rootRef, 0.1);

  // Spotlight: a soft circle that reveals the colour layer under the pointer.
  useEffect(() => {
    const root = rootRef.current;
    const cut = cutRef.current;
    if (!root || !cut) return;
    const reduced = prefersReducedMotion();
    const canHover = window.matchMedia('(hover: hover)').matches;

    const cur = { x: 0.5, y: 0.4, r: 0 };
    const tgt = { x: 0.5, y: 0.4, r: 0 };
    let pointerIn = false;
    let touching = false;
    let introUntil = 0;
    let visible = true;
    let raf = 0;
    let releaseTimer = 0;

    const write = (w) => {
      cut.style.setProperty('--sp-x', `${(cur.x * 100).toFixed(2)}%`);
      cut.style.setProperty('--sp-y', `${(cur.y * 100).toFixed(2)}%`);
      cut.style.setProperty('--sp-r', `${(cur.r * w).toFixed(1)}px`);
    };

    if (reduced) {
      cur.x = 0.52; cur.y = 0.36; cur.r = 0.3;
      write(cut.getBoundingClientRect().width);
      return;
    }

    const radius = () => (window.innerWidth < 700 ? 0.38 : 0.32);

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const w = cut.getBoundingClientRect().width || 1;
      const auto = !pointerIn && !touching && (now < introUntil || !canHover);
      if (auto) {
        tgt.x = 0.5 + 0.3 * Math.sin(now * 0.0007);
        tgt.y = 0.36 + 0.2 * Math.sin(now * 0.0011 + 1);
        tgt.r = radius();
      } else if (!pointerIn && !touching) {
        tgt.r = 0;
      }
      cur.x += (tgt.x - cur.x) * 0.14;
      cur.y += (tgt.y - cur.y) * 0.14;
      cur.r += (tgt.r - cur.r) * 0.1;
      write(w);
    };

    const toStage = (e) => {
      const r = cut.getBoundingClientRect();
      tgt.x = (e.clientX - r.left) / r.width;
      tgt.y = (e.clientY - r.top) / r.height;
      tgt.r = radius();
      const hr = root.getBoundingClientRect();
      root.style.setProperty('--lx', `${e.clientX - hr.left}px`);
      root.style.setProperty('--ly', `${e.clientY - hr.top}px`);
    };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      pointerIn = true;
      setTouched(true);
      toStage(e);
    };
    const onLeave = () => { pointerIn = false; };
    const onDown = (e) => {
      if (e.pointerType !== 'touch') return;
      clearTimeout(releaseTimer);
      touching = true;
      setTouched(true);
      toStage(e);
    };
    const onTouchMove = (e) => touching && toStage(e);
    const onUp = () => {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => { touching = false; }, 1200);
    };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    io.observe(root);

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onTouchMove);
    window.addEventListener('pointerup', onUp);
    introUntil = performance.now() + 4200;
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(releaseTimer);
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onTouchMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <section
      id="home"
      className={`hero ${ready ? 'is-ready' : ''} ${touched ? 'is-touched' : ''}`}
      ref={rootRef}
      aria-label="Introduction"
    >
      <div className="hero__light" aria-hidden="true" />

      <p className="hero__hello">Hello, I’m</p>
      <h1 className="sr-only">{site.name}</h1>
      <p className="hero__name hero__name--l" aria-hidden="true">Abanob</p>
      <p className="hero__name hero__name--r" aria-hidden="true">Nabeh</p>

      <div className="hero__stage" ref={stageRef}>
        <div className="hero__disc" aria-hidden="true" />
        <div className="hero__cutout" ref={cutRef}>
          <img
            className="is-dark"
            src={asset('/images/cutout.webp')}
            srcSet={`${asset('/images/cutout-sm.webp')} 768w, ${asset('/images/cutout.webp')} 1227w`}
            sizes="(max-width: 1099px) 94vw, 46vw"
            alt=""
            aria-hidden="true"
            width="1227"
            height="1281"
            decoding="sync"
            draggable="false"
          />
          <img
            className="is-color"
            src={asset('/images/cutout.webp')}
            srcSet={`${asset('/images/cutout-sm.webp')} 768w, ${asset('/images/cutout.webp')} 1227w`}
            sizes="(max-width: 1099px) 94vw, 46vw"
            alt="Portrait of Abanob Nabeh, smiling"
            width="1227"
            height="1281"
            decoding="sync"
            fetchPriority="high"
            draggable="false"
          />
        </div>
      </div>

      <div className="hero__side">
        <TypeRole run={ready} />
        <p className="hero__intro">{site.intro}</p>
        <div className="hero__cta">
          <a href="#about" className="btn btn--primary" onClick={anchorClick('about')}>
            Explore My Journey <Icon name="arrow" />
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={anchorClick('contact')}>
            Contact Me
          </a>
          <a href={site.cv} className="btn btn--ghost btn--cv" download>
            Download CV
          </a>
        </div>
        <ul className="hero__socials" aria-label="Social links">
          {socials.map((so, i) => (
            <li key={so.id} style={{ '--i': i }}>
              <a
                className="hsoc"
                href={so.url}
                data-label={so.label}
                aria-label={so.label}
                {...(so.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <Icon name={so.id} size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="hero__hint" aria-hidden="true"><i /> {HINT}</p>
    </section>
  );
}
