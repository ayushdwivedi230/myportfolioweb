import { Github, Linkedin } from 'lucide-react';
import { navigation, personalInfo } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="/#top">{personalInfo.name}<span>Full-Stack Developer · Cloud Computing</span></a>
        <nav className="footer-nav" aria-label="Footer navigation">{navigation.map((item) => <a key={item.href} href={'/' + item.href}>{item.label}</a>)}</nav>
        <div className="footer-socials">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
          <a href="/#top">Back to top</a><a href={personalInfo.resumePath} target="_blank" rel="noreferrer">Résumé</a><span>© {new Date().getFullYear()} Ayush Dwivedi</span>
        </div>
      </div>
    </footer>
  );
}
