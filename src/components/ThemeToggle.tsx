import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
    const light = localStorage.getItem('theme') === 'light';
    document.documentElement.classList.toggle('light', light);
    setIsLight(light);
  }, []);
  const toggle = () => {
    const next = !isLight;
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
    setIsLight(next);
  };
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'} aria-pressed={isLight}>
    {isLight ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
  </button>;
}
