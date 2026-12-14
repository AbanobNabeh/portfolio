import { useEffect, useState } from 'react';
import { nav } from '../data/content';
import { anchorClick } from '../lib/navigate';
import Icon from './Icons';
import { Logo } from './Extras';

export default function Nav({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="nav__bar glass" aria-label="Primary">
          <a href="#home" className="nav__brand" onClick={anchorClick('home')} aria-label="Abanob Nabeh — home">
            <Logo size={36} />
            <span className="nav__brand-text">Abanob Nabeh</span>
          </a>

          <ul className="nav__links">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={anchorClick(n.id)}
                  className={active === n.id ? 'is-active' : ''}
                  aria-current={active === n.id ? 'true' : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__tools">
            <button
              className="icon-btn nav__burger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </nav>
      </header>

      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} {...(!open ? { inert: '' } : {})}>
        <button className="icon-btn drawer__close" onClick={close} aria-label="Close menu">
          <Icon name="close" size={22} />
        </button>
        <ul className="drawer__links">
          {nav.map((n, i) => (
            <li key={n.id} style={{ '--i': i }}>
              <a href={`#${n.id}`} onClick={anchorClick(n.id, close)} className={active === n.id ? 'is-active' : ''}>
                <span className="drawer__num">{String(i + 1).padStart(2, '0')}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Constellation progress rail (desktop) */}
      <ol className="rail" aria-hidden="true">
        {nav.map((n) => (
          <li key={n.id} className={active === n.id ? 'is-active' : ''}>
            <a href={`#${n.id}`} tabIndex={-1} onClick={anchorClick(n.id)} title={n.label}>
              <span />
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
