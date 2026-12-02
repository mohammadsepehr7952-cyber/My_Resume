import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaTelegram, FaWhatsapp, FaKaggle } from 'react-icons/fa6';
import { MdEmail, MdDarkMode, MdLightMode, MdClose, MdChevronLeft, MdChevronRight, MdPhotoLibrary } from 'react-icons/md';
import { links, skills, projects, certs, portrait, t } from './data.js';

const icons = [
  ['github', FaGithub, 'GitHub'], ['linkedin', FaLinkedinIn, 'LinkedIn'], ['kaggle', FaKaggle, 'Kaggle'],
  ['instagram', FaInstagram, 'Instagram'], ['telegram', FaTelegram, 'Telegram'],
  ['whatsapp', FaWhatsapp, 'WhatsApp'], ['email', MdEmail, 'Email']
];
const img = name => `${import.meta.env.BASE_URL}img/${name}.webp`;
const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

function Socials() {
  return (
    <ul className="socials">
      {icons.filter(([k]) => links[k]).map(([k, Icon, name]) => (
        <li key={k}><a href={links[k]} target={k === 'email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={name} title={name}><Icon aria-hidden="true" /></a></li>
      ))}
    </ul>
  );
}

function Lightbox({ items, start, onClose, L }) {
  const [i, setI] = useState(start);
  const n = items.length;
  const go = d => setI(v => (v + d + n) % n);
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, []);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[i].alt} onClick={onClose}>
      <button className="lb-btn lb-close" onClick={onClose} aria-label={L.close} autoFocus><MdClose aria-hidden="true" /></button>
      {n > 1 && <button className="lb-btn lb-prev" onClick={e => { e.stopPropagation(); go(-1); }} aria-label={L.prev}><MdChevronLeft aria-hidden="true" /></button>}
      <figure onClick={e => e.stopPropagation()}>
        <img src={items[i].src} alt={items[i].alt} />
        <figcaption>{items[i].alt} <span>{i + 1} / {n}</span></figcaption>
      </figure>
      {n > 1 && <button className="lb-btn lb-next" onClick={e => { e.stopPropagation(); go(1); }} aria-label={L.next}><MdChevronRight aria-hidden="true" /></button>}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => read('lang', 'fa'));
  const [theme, setTheme] = useState(() => read('theme', 'dark'));
  const [filter, setFilter] = useState('all');
  const [box, setBox] = useState(null);
  const L = t[lang];

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang; d.dir = lang === 'fa' ? 'rtl' : 'ltr'; d.dataset.theme = theme;
    write('lang', lang); write('theme', theme);
  }, [lang, theme]);

  const shown = projects.filter(p => filter === 'all' || p.type === filter);
  const openProject = p => setBox({ start: 0, items: Array.from({ length: p.shots }, (_, k) => ({ src: img(`${p.id}-${k + 1}`), alt: p[lang].title })) });
  const certItems = certs.map(c => ({ src: img(`cert-${c.id}`), alt: `${c[lang]} (${c.issuer[lang]})` }));
  const fmt = d => new Date(d).toLocaleDateString(lang === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">MSR</a>
        <nav aria-label="Main">
          <a href="#about">{L.nav.about}</a><a href="#projects">{L.nav.projects}</a><a href="#certificates">{L.nav.certs}</a><a href="#contact">{L.nav.contact}</a>
        </nav>
        <div className="tools">
          <button className="ghost" onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}>{L.lang}</button>
          <button className="ghost icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={L.theme} title={L.theme}>
            {theme === 'dark' ? <MdLightMode aria-hidden="true" /> : <MdDarkMode aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-text" data-enter>
            <h1>{L.name}</h1>
            <p className="role">{L.role}</p>
            <p className="lead">{L.intro}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">{L.cta}</a>
              <a className="btn" href="#contact">{L.cta2}</a>
            </div>
            <Socials />
          </div>
          <div className={`arch${portrait.cutout ? ' cutout' : ''}`} data-enter>
            <img src={`${import.meta.env.BASE_URL}img/${portrait.file}`} alt={L.name} width="400" height="500" />
          </div>
        </section>

        <section id="about" className="wrap block">
          <h2>{L.aboutT}</h2>
          <div className="two">
            <div><h3>{L.skillsT}</h3><ul className="chips">{skills.map(s => <li key={s}>{s}</li>)}</ul></div>
            <div><h3>{L.eduT}</h3><p>{L.edu}</p></div>
          </div>
        </section>

        <section id="projects" className="wrap block">
          <h2>{L.projectsT}</h2>
          <div className="filters" role="group">
            {['all', 'ml', 'web'].map(f => (
              <button key={f} className={filter === f ? 'on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{L[f]}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map(p => (
              <article key={p.id} className="card">
                <button className="shot" onClick={() => openProject(p)} aria-label={`${p[lang].title}: ${p.shots} ${L.photos}`}>
                  <img src={img(`${p.id}-cover`)} alt="" loading="lazy" decoding="async" />
                  <span className="badge"><MdPhotoLibrary aria-hidden="true" /> {p.shots} {L.photos}</span>
                </button>
                <div className="body">
                  <h3>{p[lang].title}</h3>
                  <p>{p[lang].text}</p>
                  <ul className="chips small">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>
                  {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noopener noreferrer">{L.live}</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="wrap block">
          <h2>{L.certsT}</h2>
          <div className="certs">
            {certs.map((c, k) => (
              <button key={c.id} className="cert" onClick={() => setBox({ start: k, items: certItems })}>
                <img src={img(`cert-${c.id}`)} alt="" loading="lazy" decoding="async" />
                <span className="cert-t">{c[lang]}</span>
                <span className="cert-d">{c.issuer[lang]} · {c.date ? fmt(c.date) : c.hours[lang]}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap block">
          <h2>{L.contactT}</h2>
          <p>{L.contactText}</p>
          <Socials />
        </section>
      </main>
      <footer className="wrap foot">© {new Date().getFullYear()} {L.name}</footer>
      {box && <Lightbox items={box.items} start={box.start} onClose={() => setBox(null)} L={L} />}
    </>
  );
}
