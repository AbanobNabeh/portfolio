import { useState } from 'react';
import { site, socials } from '../data/content';
import { anchorClick } from '../lib/navigate';
import Icon from './Icons';
import { Logo } from './Extras';
import Tile from './Tile';
import { SectionHead } from './About';

const YEAR = new Date().getFullYear();
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (values.name.trim().length < 2) er.name = 'Please tell me your name.';
    if (!emailOk(values.email.trim())) er.email = 'That email doesn’t look right.';
    if (values.message.trim().length < 10) er.message = 'A few more words, please (10+ characters).';
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`c-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    // No backend: hand the message to the visitor's mail app, addressed to the owner.
    const subject = encodeURIComponent(`Hello from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field = (id, label, props = {}) => (
    <div className={`field ${errors[id] ? 'has-error' : ''}`}>
      <label htmlFor={`c-${id}`}>{label}</label>
      {id === 'message' ? (
        <textarea id={`c-${id}`} rows="5" value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `e-${id}` : undefined} {...props} />
      ) : (
        <input id={`c-${id}`} value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `e-${id}` : undefined} {...props} />
      )}
      {errors[id] && <p className="field__error" id={`e-${id}`} role="alert">{errors[id]}</p>}
    </div>
  );

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          id="contact-title"
          eyebrow="Contact"
          title="Let’s start something new."
          lead="Got an idea, a question, or just want to say hello? My inbox is always open."
        />

        <div className="bento bento--contact">
          <Tile className="t-pitch tile--gold">
            <span className="t-pitch__status"><i aria-hidden="true" /> Open to ideas &amp; collaborations</span>
            <p className="t-pitch__big">Tell me what you’re imagining.</p>
          </Tile>

          <Tile className="t-form" delay={80}>
            <form className="form" onSubmit={submit} noValidate>
              {sent ? (
                <div className="form__done" role="status">
                  <span className="form__check"><Icon name="check" size={30} /></span>
                  <h3>Your mail app should be opening.</h3>
                  <p>Just press send there and your message is on its way. Thank you!</p>
                  <button type="button" className="btn btn--ghost" onClick={() => { setSent(false); setValues({ name: '', email: '', message: '' }); }}>
                    Write another
                  </button>
                </div>
              ) : (
                <>
                  {field('name', 'Your name', { autoComplete: 'name', placeholder: 'Jane Doe' })}
                  {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'jane@example.com' })}
                  {field('message', 'Message', { placeholder: 'What’s on your mind?' })}
                  <button type="submit" className="btn btn--primary form__submit">
                    Send message <Icon name="send" />
                  </button>
                </>
              )}
            </form>
          </Tile>

          <Tile as="a" href={`mailto:${site.email}`} className="t-mail" delay={120}>
            <span className="t-label">Email</span>
            <span className="t-mail__addr"><Icon name="mail" size={22} /> {site.email}</span>
          </Tile>

          <Tile className="t-loc" delay={160}>
            <span className="t-label">Based in</span>
            <span className="t-loc__place"><Icon name="pin" size={22} /> {site.location}</span>
          </Tile>

          <Tile className="t-soc" delay={200}>
            <span className="t-label">Elsewhere</span>
            <ul className="socials" aria-label="Social links">
              {socials.filter((s) => s.id !== 'mail').map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="social" aria-label={`${s.label} (opens in a new tab)`}>
                    <Icon name={s.id} size={22} />
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Tile>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onToggleTheme, theme }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand"><Logo size={28} /> © {YEAR} {site.name}</p>
        <p className="footer__note">Built with Flutter, Laravel and care in {site.location.split(',')[0]}.</p>
        <div className="footer__tools">
          <a href="#home" className="btn btn--ghost footer__btn" onClick={anchorClick('home')}>
            <Icon name="up" size={18} /> Top
          </a>
        </div>
      </div>
    </footer>
  );
}
