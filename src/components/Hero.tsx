import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import HeroPortrait from './HeroPortrait';

const roles = personalInfo.roles;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setRoleIndex(index => (index + 1) % roles.length), 3600);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return <section id="top" className="hero-section" aria-labelledby="hero-name">
    <div className="hero-content">
      <div className="hero-heading">
        <h1 id="hero-name">Ayush<br /><span>Dwivedi.</span></h1>
        <div className="role-line">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={roles[roleIndex]} className="rotating-role"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: .23 }}>
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <HeroPortrait />
      <div className="hero-details">
        <p className="hero-intro">Final-year Computer Science student specializing in full-stack development and cloud computing. I build reliable web applications, real-time systems and backend solutions with a focus on performance, scalability and user experience.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore work <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="button button-secondary" href={personalInfo.resumePath} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="hero-socials">
          <a href={personalInfo.github} target="_blank" rel="noreferrer"><Github size={19} aria-hidden="true" /> GitHub</a>
          <span className="social-rule" aria-hidden="true" />
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} aria-hidden="true" /> LinkedIn</a>
        </div>
      </div>
    </div>
  </section>;
}
