import { useReveal } from '../hooks/hooks';

/** Wraps children in an element that fades/rises into view on scroll. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      data-reveal
      className={`${className} ${shown ? 'is-in' : ''}`.trim()}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
