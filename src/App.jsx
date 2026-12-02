import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaTelegram, FaWhatsapp } from 'react-icons/fa6';
import { SiKaggle } from 'react-icons/si';
import { MdEmail, MdDarkMode, MdLightMode } from 'react-icons/md';
import { links, skills, projects, portrait, t } from './data.js';

const icons = [
  ['github', FaGithub, 'GitHub'], ['linkedin', FaLinkedinIn, 'LinkedIn'], ['kaggle', SiKaggle, 'Kaggle'],
  ['instagram', FaInstagram, 'Instagram'], ['telegram', FaTelegram, 'Telegram'],
  ['whatsapp', FaWhatsapp, 'WhatsApp'], ['email', MdEmail, 'Email']
];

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

export default function App() {
  const [lang, setLang] = useState(() => read('lang', 'fa'));
  const [theme, setTheme] = useState(() => read('theme', 'dark'));
  const [filter, setFilter] = useState('all');
  const L = t[lang];

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang; d.dir = lang === 'fa' ? 'rtl' : 'ltr'; d.dataset.theme = theme;
    write('lang', lang); write('theme', theme);
  }, [lang, theme]);

  const shown = projects.filter(p => filter === 'all' || p.type === filter);

  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">MSR</a>
        <nav aria-label="Main">
          <a href="#about">{L.nav.about}</a><a href="#projects">{L.nav.projects}</a><a href="#contact">{L.nav.contact}</a>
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
                <img src={`${import.meta.env.BASE_URL}img/${p.img}.webp`} alt={p[lang].title} loading="lazy" />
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

        <section id="contact" className="wrap block">
          <h2>{L.contactT}</h2>
          <p>{L.contactText}</p>
          <Socials />
        </section>
      </main>
      <footer className="wrap foot">© {new Date().getFullYear()} {L.name}</footer>
    </>
  );
}
