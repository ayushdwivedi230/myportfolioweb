import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const roles = personalInfo.roles;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoUnavailable, setPhotoUnavailable] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="eyebrow"><span className="eyebrow-dot" /> Computer Science · Full-stack · Cloud</div>
          <h1>Ayush<br /><span>Dwivedi.</span></h1>
          <div className="role-line" aria-live="off">
            <span className="role-prefix">I’m a</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={roles[roleIndex]} className="rotating-role" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>{roles[roleIndex]}</motion.span>
            </AnimatePresence>
          </div>
          <p className="hero-intro">Final-year Computer Science student specializing in full-stack development and cloud computing. I build reliable web applications, real-time systems and backend solutions with a focus on performance, scalability and user experience.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore work <ArrowDown size={16} /></a>
            <a className="button button-secondary" href={personalInfo.resumePath} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <span className="social-rule" />
            <span>Based in India</span>
          </div>
        </motion.div>
        <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.7 }}>
          <div className="portrait-caption"><span>PORTRAIT</span><span>PORTFOLIO · 2026</span></div>
          <div className="portrait-frame">
            {!photoUnavailable ? <img src={personalInfo.photoPath} srcSet="/profile-720.webp 720w, /profile.webp 1378w" sizes="(max-width: 620px) 92vw, 430px" alt="Portrait of Ayush Dwivedi" fetchPriority="high" decoding="async" width="1378" height="1378" onError={() => setPhotoUnavailable(true)} /> : <div className="portrait-initials" aria-label="Ayush Dwivedi initials">AD</div>}
            <svg className="portrait-circuit" viewBox="0 0 420 460" preserveAspectRatio="none" aria-hidden="true"><path d="M0 335h65l68-68h235l52-52M52 0v70l54 54h248l66 66M225 460v-55l82-82h113" /><circle cx="133" cy="267" r="6" /><circle cx="354" cy="124" r="6" /><circle cx="307" cy="323" r="6" /></svg>
          </div>
          <div className="portrait-note"><span className="note-line" /> Engineering ideas into useful products</div>
        </motion.div>
      </div>
      <div className="hero-bottom"><a href="#projects">Scroll to selected work</a><span className="hero-bottom-line" /></div>
    </section>
  );
}
