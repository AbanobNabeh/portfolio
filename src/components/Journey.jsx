import { useEffect, useRef, useState } from 'react';
import { journey, posts } from '../data/content';
import { useScrollProgress } from '../hooks/hooks';
import Icon from './Icons';
import Tile from './Tile';
import { SectionHead } from './About';

export function Experience() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);

  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container">
        <SectionHead
          id="exp-title"
          eyebrow="Experience & Education"
          title="Experience"
          lead="Study, freelance work and what I’ve published."
        />
        <ol className="bento bento--exp" ref={ref}>
          {journey.map((m, i) => {
            const last = i === journey.length - 1;
            const reached = p >= (i + 0.25) / journey.length;
            return (
              <Tile
                as="li"
                key={m.title}
                delay={(i % 3) * 70}
                className={`t-exp t-exp--${i + 1} ${reached ? 'is-reached' : ''} ${last ? 'tile--gold' : ''}`}
              >
                <span className="t-exp__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="t-label">{m.when}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Tile>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function PostDialog({ post, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (post && !d.open) d.showModal();
    if (!post && d.open) d.close();
  }, [post]);

  return (
    <dialog
      ref={ref}
      className="post-dialog glass"
      aria-labelledby="post-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {post && (
        <article>
          <button className="icon-btn post-dialog__close" onClick={onClose} aria-label="Close article">
            <Icon name="close" size={22} />
          </button>
          <span className="eyebrow">{post.category}</span>
          <h3 id="post-title">{post.title}</h3>
          <p className="post-dialog__meta">{post.date} · {post.read}</p>
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="showcase__links">
            {post.links.map((l, i) => (
              <a key={l.href} className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <Icon name="arrowUpRight" size={18} />
              </a>
            ))}
          </div>
        </article>
      )}
    </dialog>
  );
}

export function Blog() {
  const [open, setOpen] = useState(null);

  return (
    <section id="open-source" className="section" aria-labelledby="oss-title">
      <div className="container">
        <SectionHead
          id="oss-title"
          eyebrow="Open Source"
          title="Open source"
          lead="Two Flutter packages on pub.dev."
        />
        <ul className="bento bento--blog">
          {posts.map((post, i) => (
            <Tile as="li" key={post.id} delay={i * 80} className={`t-blog t-blog--${i + 1}`}>
              <button className="t-blog__btn" onClick={() => setOpen(post)} data-cursor>
                <span className="t-blog__cat">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="t-blog__meta">
                  {post.read}
                  <span className="t-blog__go">Details <Icon name="arrow" size={16} /></span>
                </span>
              </button>
            </Tile>
          ))}
        </ul>
        <PostDialog post={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  );
}
