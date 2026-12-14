import { useCallback, useState } from 'react';
import { nav } from './data/content';
import { useActiveSection, useTheme } from './hooks/hooks';
import Nav from './components/Nav';
import Hero from './components/Hero';
import { About, WhatIDo } from './components/About';
import { Projects } from './components/Projects';
import { Experience, Blog } from './components/Journey';
import { Contact, Footer } from './components/Contact';
import { Marquee, ScrollBar } from './components/Extras';
import { Cursor, Loader, Veil } from './components/Shell';

const SECTION_IDS = nav.map((n) => n.id);

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(true);
  const active = useActiveSection(SECTION_IDS);
  const onReveal = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => setMounted(false), []);

  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      {mounted && <Loader onReveal={onReveal} onDone={onDone} />}
                  <Cursor />
      <ScrollBar />
      <Veil />
      <Nav active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <WhatIDo />
        <Projects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer theme={theme} onToggleTheme={toggleTheme} />
    </>
  );
}
