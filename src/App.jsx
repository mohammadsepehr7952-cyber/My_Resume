import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaTelegram, FaWhatsapp, FaKaggle } from 'react-icons/fa6';
import { MdEmail, MdPhotoLibrary, MdMenu } from 'react-icons/md';
import { links, contactLabels, skills, projects, certs, portrait, rotation, t } from './data.js';
import CircularCarousel from './components/CircularCarousel.jsx';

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

const ArrowIcon = () => (
  <svg className="cta-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z" />
  </svg>
);

function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const show = () => { el.classList.add('in'); setTimeout(() => el.classList.add('done'), 900 + delay); };
    if (!('IntersectionObserver' in window)) { show(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>{children}</Tag>;
}

function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, [q]);
  return m;
}

function BgVideo() {
  const [on, setOn] = useState(false);
  const phone = useMedia('(max-width: 820px)');
  useEffect(() => {
    const c = navigator.connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || (c && c.saveData)) return undefined;
    const go = () => setOn(true);
    const start = () => (window.requestIdleCallback ? window.requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1200));
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);
  const base = import.meta.env.BASE_URL;
  const poster = phone ? 'bg-poster-m.webp' : 'bg-poster.webp';
  return (
    <>
      <div className="bg" aria-hidden="true" style={{ backgroundImage: `url(${base}img/${poster})` }}>
        {on && (
          <video
            key={phone ? 'm' : 'd'}
            src={`${base}${phone ? 'bg-m.mp4' : 'bg.mp4'}`}
            autoPlay muted loop playsInline preload="auto" tabIndex={-1}
            ref={el => {
              if (!el) return;
              el.muted = true;
              const p = el.play();
              if (p && p.catch) p.catch(() => {
                const retry = () => el.play().catch(() => {});
                window.addEventListener('touchstart', retry, { once: true, passive: true });
                window.addEventListener('click', retry, { once: true });
              });
            }}
            onPlaying={e => e.currentTarget.classList.add('on')}
          />
        )}
      </div>
      <div className="bg-shade" aria-hidden="true" />
    </>
  );
}

function Lightbox({ items, start, onClose, L }) {
  const [i, setI] = useState(start);
  const [out, setOut] = useState(false);
  const touch = useRef(null);
  const popped = useRef(false);
  const n = items.length;
  const go = d => setI(v => (v + d + n) % n);
  const close = () => { setOut(true); setTimeout(onClose, 180); };
  useEffect(() => {
    const y = window.scrollY, bd = document.body, h = document.documentElement;
    const prev = { p: bd.style.position, t: bd.style.top, w: bd.style.width, o: bd.style.overflow, sb: h.style.scrollBehavior };
    h.style.scrollBehavior = 'auto';
    bd.style.position = 'fixed'; bd.style.top = `-${y}px`; bd.style.width = '100%'; bd.style.overflow = 'hidden';
    history.pushState({ lb: true }, '');
    const key = e => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    };
    const pop = () => { popped.current = true; close(); };
    window.addEventListener('keydown', key);
    window.addEventListener('popstate', pop);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('popstate', pop);
      bd.style.position = prev.p; bd.style.top = prev.t; bd.style.width = prev.w; bd.style.overflow = prev.o;
      window.scrollTo(0, y); h.style.scrollBehavior = prev.sb;
      if (!popped.current && history.state && history.state.lb) history.back();
    };
  }, []);
  const arrow = (cls, label, glyph, d) => (
    <button className={`btn3d ${cls}`} onClick={e => { e.stopPropagation(); go(d); }} aria-label={label}>
      <span className="btn3d-top">{glyph}</span><span className="btn3d-bottom" />
    </button>
  );
  return (
    <div
      className={`lightbox${out ? ' out' : ''}`} role="dialog" aria-modal="true" aria-label={items[i].alt} onClick={close}
      onTouchStart={e => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (n > 1 && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <button className="goback" onClick={e => { e.stopPropagation(); close(); }} aria-label={L.close} autoFocus>
        <span className="goback-block">
          <svg viewBox="0 0 1024 1024" height="25" width="25" aria-hidden="true">
            <path d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z" fill="#000" />
            <path d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z" fill="#000" />
          </svg>
        </span>
        <span className="goback-text">{L.close}</span>
      </button>
      {n > 1 && arrow('lb-prev', L.prev, '\u276E', -1)}
      <figure onClick={e => e.stopPropagation()}>
        <img key={i} src={items[i].src} alt={items[i].alt} />
        <figcaption>{items[i].alt} <span>{i + 1} / {n}</span></figcaption>
      </figure>
      {n > 1 && arrow('lb-next', L.next, '\u276F', 1)}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => read('lang', 'fa'));
  const theme = 'dark';
  const [filter, setFilter] = useState('all');
  const [box, setBox] = useState(null);
  const [sel, setSel] = useState('wine');
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  const wide = useMedia('(min-width: 821px)');
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const useRing = false;
  const L = t[lang];
  const stem = portrait.file.replace(/\.webp$/, '');

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang; d.dir = lang === 'fa' ? 'rtl' : 'ltr'; d.dataset.theme = theme;
    write('lang', lang);
  }, [lang, theme]);

  const secs = [['about', 'about'], ['projects', 'projects'], ['certificates', 'certs'], ['contact', 'contact']];
  useEffect(() => {
    const els = secs.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return undefined;
    const k = e => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [menu]);

  const shown = projects.filter(p => filter === 'all' || p.type === filter);
  const openProject = p => setBox({ start: 0, items: Array.from({ length: p.shots }, (_, k) => ({ src: img(`${p.id}-${k + 1}`), alt: p[lang].title })) });
  const ringItems = rotation.map(([pid, file]) => ({ src: img(file), alt: projects.find(p => p.id === pid)[lang].title }));
  const cur = projects.find(p => p.id === sel);
  const certItems = certs.map(c => ({ src: img(`cert-${c.id}`), alt: `${c[lang]} (${c.issuer[lang]})` }));
  const fmt = d => new Date(d).toLocaleDateString(lang === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <>
      <BgVideo />
      <header className="bar">
        <a className="brand" href="#top" aria-label="MSR"><img className="logo" src={img('logo')} alt="MSR" width="46" height="44" /></a>
        <nav aria-label="Main">
          {secs.map(([id, key]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{L.nav[key]}</a>)}
        </nav>
        <div className="tools">
          <button className="ghost" onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}>{L.lang}</button>
          <button className="menu-toggle" aria-label="Menu" aria-expanded={menu} aria-controls="mnavCard" onClick={() => setMenu(v => !v)}>
            <MdMenu aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className={`mnav-overlay${menu ? ' show' : ''}`} aria-hidden="true" onClick={() => setMenu(false)} onWheel={() => setMenu(false)} onTouchMove={() => setMenu(false)} />
      <div id="mnavCard" className={`mnav-card${menu ? ' show' : ''}`} role="dialog" aria-label="Menu" onClick={e => { if (e.target.closest('a')) setMenu(false); }}>
        <div className="mnav-head">
          <div className="brand"><img className="logo" src={img('logo')} alt="MSR" width="46" height="44" /></div>
          <button className="mnav-close" onClick={() => setMenu(false)} aria-label={L.close}>&times;</button>
        </div>
        <div className="mnav-sep" />
        {secs.map(([id, key], k) => (
          <a key={id} href={`#${id}`} className="mnav-item mnav-link" style={{ '--i': k }} aria-current={active === id ? 'true' : undefined}>{L.nav[key]}</a>
        ))}
        <div className="mnav-sep mnav-sep-2" />
        {[['whatsapp', FaWhatsapp, 'WhatsApp'], ['telegram', FaTelegram, 'Telegram'], ['email', MdEmail, L.emailLbl]].filter(([k]) => links[k]).map(([k, Icon, label], j) => (
          <a key={k} href={links[k]} className="mnav-item mnav-contact" style={{ '--i': secs.length + j }} target={k === 'email' ? undefined : '_blank'} rel="noopener noreferrer">
            <span className="mnav-ic"><Icon aria-hidden="true" /></span>
            <span className="mnav-ct"><small>{label}</small><b>{contactLabels[k]}</b></span>
          </a>
        ))}
      </div>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-text" data-enter>
            <h1>{L.name}</h1>
            <p className="role">{L.role}</p>
            <p className="lead">{L.intro}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">{L.cta}<ArrowIcon /></a>
              <a className="btn" href="#contact">{L.cta2}</a>
            </div>
            <Socials />
          </div>
          <div className={`arch${portrait.cutout ? ' cutout' : ''}`} data-enter>
            <img
              src={`${import.meta.env.BASE_URL}img/${stem}-480.webp`}
              srcSet={[320, 480, 720].map(w => `${import.meta.env.BASE_URL}img/${stem}-${w}.webp ${w}w`).join(', ')}
              sizes="(max-width: 820px) 280px, 360px"
              alt={L.name} width="400" height="500" fetchpriority="high" decoding="async"
            />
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
          {useRing ? (
            <div className="ring">
              <div className="ring-stage">
                <CircularCarousel items={ringItems} preset="cylinder" intro="rise" cardWidth={300} aspectRatio={1.6} gap={28} autoplay="drift" speed={9} cornerRadius={14} fadeColor={theme === 'dark' ? '#0B132B' : '#FBF7EF'} onItemClick={(it, i) => setSel(rotation[i][0])} />
              </div>
              <p className="ring-hint">{L.hint}</p>
              <article className="detail">
                <h3>{cur[lang].title}</h3>
                <p>{cur[lang].text}</p>
                <ul className="chips small">{cur.tags.map(x => <li key={x}>{x}</li>)}</ul>
                <div className="detail-actions">
                  {cur.demo && <a className="btn primary" href={cur.demo} target="_blank" rel="noopener noreferrer">{L.live}</a>}
                  <button className="btn" onClick={() => openProject(cur)}>{L.allImages} ({cur.shots})</button>
                </div>
              </article>
            </div>
          ) : (<>
          <div className="filters" role="group">
            {['all', 'ml', 'web'].map(f => (
              <button key={f} className={filter === f ? 'on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{L[f]}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map((p, idx) => (
              <Reveal as="article" key={p.id} delay={idx * 80} className="card">
                <button className="shot" onClick={() => openProject(p)} aria-label={`${p[lang].title}: ${p.shots} ${L.photos}`}>
                  <img src={img(`${p.id}-cover`)} alt="" loading="lazy" decoding="async" />
                  <span className="badge"><MdPhotoLibrary aria-hidden="true" /> {p.shots} {L.photos}</span>
                </button>
                <div className="body">
                  <h3>{p[lang].title}</h3>
                  <p>{p[lang].text}</p>
                  <ul className="chips small">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>
                  {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noopener noreferrer">{L.live}<ArrowIcon /></a>}
                </div>
              </Reveal>
            ))}
          </div>
          </>)}
        </section>

        <section id="certificates" className="wrap block">
          <h2>{L.certsT}</h2>
          <div className="certs">
            {certs.map((c, k) => (
              <Reveal as="button" key={c.id} delay={(k % 4) * 80} className="cert" onClick={() => setBox({ start: k, items: certItems })}>
                <img src={img(`cert-${c.id}-s`)} alt="" loading="lazy" decoding="async" />
                <span className="cert-t">{c[lang]}</span>
                <span className="cert-d"><bdi>{c.issuer[lang]}</bdi> · <bdi>{c.date ? fmt(c.date) : c.hours[lang]}</bdi></span>
              </Reveal>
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
