import { asset } from '../lib/asset';
import { about, site, whatIDo } from '../data/content';
import Icon from './Icons';
import Reveal from './Reveal';
import Tile from './Tile';
import { Portrait } from './Hero';

export function SectionHead({ id, eyebrow, title, lead }) {
  return (
    <header className="section-head">
      <Reveal as="h2" id={id} className="section-title" delay={80}>{title}</Reveal>
      {lead && <Reveal as="p" className="section-lead" delay={160}>{lead}</Reveal>}
    </header>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" eyebrow="About me" title="About" />

        <div className="bento bento--about">
          <Tile className="t-photo">
            <div className="t-photo__img">
              <Portrait
                src={asset('/images/portrait-about.webp')}
                srcSmall={asset('/images/portrait-about-sm.webp')}
                fallbackSrc={asset('/images/portrait-about.jpg')}
                alt="Abanob Nabeh in his room, lit by warm and blue light"
                position="50% 20%"
              />
            </div>
            <span className="t-photo__tag"><Icon name="pin" size={16} /> {site.location}</span>
          </Tile>

          <Tile className="t-bio" delay={80}>
            <p className="t-label">About me</p>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 't-bio__lead' : 't-bio__p'}>{p}</p>
            ))}
          </Tile>

          {about.facts.map((f, i) => (
            <Tile key={f.label} className={`t-fact t-fact--${i + 1}`} delay={120 + i * 70}>
              <span className="t-label">{f.label}</span>
              <strong>{f.value}</strong>
            </Tile>
          ))}

          <Tile className="t-explore" delay={200}>
            <p className="t-label">Main tools</p>
            <ul>
              {about.exploring.map((e) => (
                <li key={e} className="tag">{e}</li>
              ))}
            </ul>
          </Tile>
        </div>
      </div>
    </section>
  );
}

export function WhatIDo() {
  return (
    <section id="what-i-do" className="section" aria-labelledby="wid-title">
      <div className="container">
        <SectionHead
          id="wid-title"
          eyebrow="Skills"
          title="Skills"
          lead="What I use day to day."
        />
        <ul className="bento bento--wid">
          {whatIDo.map((item, i) => (
            <Tile as="li" key={item.title} className={`t-wid t-wid--${i + 1} ${i === 0 ? 'tile--gold' : ''}`} delay={(i % 3) * 80}>
              <span className="t-wid__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="t-wid__icon"><Icon name={item.icon} size={i === 0 ? 34 : 26} /></span>
              <div className="t-wid__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul className="t-tags">
                  {item.tags.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </div>
            </Tile>
          ))}
        </ul>
      </div>
    </section>
  );
}
