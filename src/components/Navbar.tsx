import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navigation, personalInfo } from '../data/portfolio';

const links = navigation;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = links.map(({ href }) => document.querySelector(href)).filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActive(`#${visible.target.id}`);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Ayush Dwivedi, home">
          <span className="brand-mark">AD</span><span>Ayush Dwivedi</span>
        </a>
        <div className="desktop-links">
          {links.map((link) => <a key={link.href} className={active === link.href ? 'nav-link active' : 'nav-link'} href={link.href}>{link.label}</a>)}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="resume-link" href={personalInfo.resumePath} target="_blank" rel="noreferrer"><Download size={15} /> Resume</a>
          <button className="mobile-menu-button" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
          {links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}<span>↗</span></a>)}
          <a className="mobile-resume" href={personalInfo.resumePath} target="_blank" rel="noreferrer" onClick={closeMenu}>View resume <Download size={16} /></a>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
