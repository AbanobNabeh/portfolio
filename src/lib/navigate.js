// Section navigation with a cinematic page-transition veil.
// Components call goTo(id); <Veil /> listens, plays the transition and scrolls.

export const NAV_EVENT = 'an:navigate';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function goTo(id) {
  window.dispatchEvent(new CustomEvent(NAV_EVENT, { detail: { id } }));
}

/** onClick helper for <a href="#id"> links. Keeps the href for no-JS / open-in-new-tab. */
export function anchorClick(id, after) {
  return (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    goTo(id);
    if (after) after();
  };
}

export function scrollToSection(id, behavior = 'instant') {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: 'start' });
  if (history.replaceState) history.replaceState(null, '', id === 'home' ? '#' : `#${id}`);
  // Move focus for keyboard / screen reader users without causing a visual jump.
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
