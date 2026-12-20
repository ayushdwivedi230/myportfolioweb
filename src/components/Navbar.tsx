import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import ThemeToggle from './ThemeToggle';
import CommandPalette from './CommandPalette';
import { navigation, personalInfo } from '../data/portfolio';

export default function Navbar({ isHome }: { isHome: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const menuButton = useRef<HTMLButtonElement>(null);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark', !dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#f5f3ee' : '#171717');
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch { /* Theme remains usable without storage. */ }
    setDark(!dark);
  };

  useEffect(() => {
    if (!isHome) return;
    const sections = navigation.map(({ href }) => document.querySelector(href));
    const update = () => {
      const visible = sections.filter(section => section && section.getBoundingClientRect().top <= window.innerHeight * .3);
      setActive(visible.length ? '#' + visible.at(-1)?.id : '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [isHome]);

  const hrefFor = (hash: string) => (isHome ? '' : '/') + hash;
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
  }}>
    <nav className="nav-shell" aria-label="Main navigation">
      <a className="brand" href={hrefFor('#top')} onClick={() => setOpen(false)} aria-label="Ayush Dwivedi, home">
        <BrandMark className="brand-mark" />
        <span>Ayush Dwivedi</span>
      </a>
      <div className="desktop-links">{navigation.map(link => <a key={link.href} className="nav-link" aria-current={active === link.href ? 'location' : undefined} href={hrefFor(link.href)}>{link.label}</a>)}</div>
      <div className="nav-actions">
        <CommandPalette toggleTheme={toggleTheme} />
        <ThemeToggle dark={dark} toggle={toggleTheme} />
        <a className="resume-link" href={personalInfo.resumePath} target="_blank" rel="noreferrer">Résumé</a>
        <button ref={menuButton} className="mobile-menu-button" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{open && <motion.div id="mobile-navigation" className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
        {navigation.map(link => <a key={link.href} href={hrefFor(link.href)} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a href={personalInfo.resumePath} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>View résumé</a>
      </motion.div>}</AnimatePresence>
    </nav>
  </header>;
}
