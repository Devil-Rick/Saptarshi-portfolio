import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Home from './pages/Home';
import Work from './pages/Work';
import About from './pages/About';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import { useVisualEffects } from './effects';

const pages = { home: Home, work: Work, about: About, experience: Experience, contact: Contact };
const readPage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'home';
const readTheme = () => {
  try { const saved = localStorage.getItem('pal'); if (saved) return saved === 'daylight' ? 'daylight' : 'graphite'; } catch {}
  return matchMedia('(prefers-color-scheme:light)').matches ? 'daylight' : 'graphite';
};

export default function App() {
  const [page, setPage] = useState(readPage);
  const [theme, setTheme] = useState(readTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selection, setSelection] = useState(null);
  useVisualEffects(page);
  useEffect(() => {
    const change = () => {
      setSelection(null); setMenuOpen(false);
      const update = () => setPage(readPage());
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        const transition = document.startViewTransition(() => flushSync(update));
        // Rapid navigation can legitimately skip an in-progress animation.
        transition.ready.catch(() => {});
      }
      else update();
    };
    const closeMenu = event => {
      if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('mb')?.focus(); }
    };
    const click = event => { if (event.target.closest('nav a')) setMenuOpen(false); };
    const resize = () => { if (innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('hashchange', change);
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', closeMenu);
    document.addEventListener('click', click);
    return () => { window.removeEventListener('hashchange', change); window.removeEventListener('resize', resize); document.removeEventListener('keydown', closeMenu); document.removeEventListener('click', click); };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.pal = theme;
    try { localStorage.setItem('pal', theme); } catch {}
  }, [theme]);
  useEffect(() => {
    document.title = document.getElementById(page)?.dataset.t || 'Saptarshi Dhibar – AI Engineer';
    window.scrollTo(0, 0);
    document.querySelectorAll('nav a.nk').forEach(a => {
      const active = a.hash === `#${page}`;
      a.classList.toggle('on', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }, [page]);
  const onOpen = (indices, index) => setSelection({ indices: page === 'home' ? [index] : indices, position: page === 'home' ? 0 : indices.indexOf(index) });
  const onSubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.querySelector('#n').value.trim();
    const email = form.querySelector('#e').value.trim();
    const message = form.querySelector('#m').value.trim();
    const note = form.querySelector('#note');
    if (!name || !message) { note.textContent = 'Please enter your name and a message.'; return; }
    const topic = form.querySelector('input[name="t"]:checked')?.value || '';
    note.textContent = 'Opening your email app to send this message.';
    window.location.href = `mailto:saptarshidhibar422@gmail.com?subject=${encodeURIComponent(`${topic} – ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
  };
  const Page = pages[page];
  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content').focus(); }}>Skip to content</a>
    <div className="orbs" aria-hidden="true"><i /><i /></div><div className="cg" aria-hidden="true" /><div className="cur" aria-hidden="true" /><div className="cdot" aria-hidden="true" /><div className="bar" aria-hidden="true" />
    <Header page={page} theme={theme} toggleTheme={() => setTheme(theme === 'daylight' ? 'graphite' : 'daylight')} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main id="main-content" tabIndex={-1}><Page onOpen={onOpen} onSubmit={onSubmit} /></main>
    {selection && <ProjectModal selection={selection} setSelection={setSelection} onClose={() => setSelection(null)} />}
    <Footer />
  </>;
}
