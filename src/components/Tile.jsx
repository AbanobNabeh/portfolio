import Reveal from './Reveal';

/** A bento tile: reveals on scroll and carries a soft light that follows the pointer. */
export default function Tile({ as = 'div', className = '', delay = 0, children, ...rest }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Reveal as={as} delay={delay} className={`tile ${className}`} onPointerMove={onMove} {...rest}>
      {children}
    </Reveal>
  );
}
