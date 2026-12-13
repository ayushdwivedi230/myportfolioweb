import { useEffect, useRef, useState } from 'react';
import { Command, Search, X } from 'lucide-react';
import { navigation, personalInfo, socialLinks } from '../data/portfolio';
import { projects } from '../data/projects';

export default function CommandPalette({ toggleTheme }: { toggleTheme: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');

  function open() {
    setQuery('');
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  const close = () => dialog.current?.close();
  const entries = [
    ...navigation.map(link => ({ ...link, href: '/' + link.href })),
    ...projects.map(item => ({ label: item.title, href: '/work/' + item.id })),
    { label: 'Engineering Playground', href: '/playground' },
    { label: 'View résumé', href: personalInfo.resumePath, external: true },
    { label: 'Download résumé', href: personalInfo.resumePath, download: true },
    ...socialLinks.map(link => ({ ...link, external: true })),
  ];
  const matches = (label: string) => label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      close();
      setNotice('Email copied.');
    } catch {
      close();
      setNotice(personalInfo.email);
    }
  };

  return <>
    <button type="button" className="theme-toggle command-trigger" aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K" onClick={open}><Command size={16} /><kbd>K</kbd></button>
    <span className="command-notice" role="status">{notice && <button type="button" onClick={() => setNotice('')}>{notice} ×</button>}</span>
    <dialog ref={dialog} className="command-dialog" aria-label="Command palette" onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const controls = [...(results.current?.querySelectorAll<HTMLElement>('a, button') ?? [])];
        const index = controls.indexOf(document.activeElement as HTMLElement);
        const next = index < 0 ? (event.key === 'ArrowDown' ? controls[0] : controls.at(-1)) : controls[index + (event.key === 'ArrowDown' ? 1 : -1)];
        event.preventDefault();
        (next ?? input.current)?.focus();
      }}>
      <div className="command-search"><Search size={19} /><input ref={input} aria-label="Search commands" placeholder="Find a project or action…" value={query} onChange={event => setQuery(event.target.value)} /><button type="button" aria-label="Close command palette" onClick={close}><X size={19} /></button></div>
      <ul ref={results} className="command-results">
        {entries.filter(entry => matches(entry.label)).map(entry => <li key={entry.label}><a href={entry.href} download={'download' in entry ? true : undefined} target={'external' in entry ? '_blank' : undefined} rel="noreferrer" onClick={close}>{entry.label}</a></li>)}
        {matches('Switch theme') && <li><button type="button" onClick={() => { toggleTheme(); close(); }}>Switch theme</button></li>}
        {matches('Copy email address') && <li><button type="button" onClick={copy}>Copy email address</button></li>}
        {!entries.some(entry => matches(entry.label)) && !matches('Switch theme') && !matches('Copy email address') && <li className="command-empty">No matching commands.</li>}
      </ul>
    </dialog>
  </>;
}
