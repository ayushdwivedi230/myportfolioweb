import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return;
    setStatus('submitting');
    try {
      const response = await fetch('https://formspree.io/f/mqeynkke', {
        method: 'POST', body: JSON.stringify(Object.fromEntries(data.entries())),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('The message could not be sent.');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Contact</span>
          <h2 id="contact-title">Let’s build something <span>meaningful.</span></h2>
          <p>For software engineering opportunities, project conversations, or a quick hello.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <a className="contact-link" href={`mailto:${personalInfo.email}`}><Mail aria-hidden="true" /><span><small>Email</small>{personalInfo.email}</span></a>
            <a className="contact-link" href={personalInfo.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /><span><small>GitHub</small>ayushdwivedi230</span></a>
            <a className="contact-link" href={personalInfo.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /><span><small>LinkedIn</small>Ayush Dwivedi</span></a>
            <div className="case-actions">
              <button className="button button-secondary" type="button" onClick={async () => {
                try { await navigator.clipboard.writeText(personalInfo.email); setCopyStatus('Email copied.'); }
                catch { setCopyStatus('Copy the email address from the link above.'); }
              }}>Copy email</button>
              <a className="button button-secondary" href={personalInfo.resumePath} target="_blank" rel="noreferrer">View résumé</a>
            </div>
            <p className="form-status" role="status">{copyStatus}</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254} />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={5000} />
            <div className="honeypot" aria-hidden="true"><label htmlFor="contact-company">Leave this field empty</label><input id="contact-company" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
            <button className="button button-primary" type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message'} <Send size={15} aria-hidden="true" />
            </button>
            <p className="form-status" role="status" aria-live="polite">
              {status === 'success' && <><CheckCircle2 size={16} aria-hidden="true" /> Message sent. Thanks for reaching out.</>}
              {status === 'error' && <><AlertCircle size={16} aria-hidden="true" /> Message not sent. Please use the direct email link.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
