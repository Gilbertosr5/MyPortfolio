import { useRef } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { socialLinks } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import '../styles/Contact.css';

const channels = [
  { label: 'LinkedIn', href: socialLinks.linkedin },
  { label: 'GitHub', href: socialLinks.github },
];

export const Contact = () => {
  const { t } = useLanguage();
  const { copied, copy } = useCopyToClipboard();
  const emailRef = useRef<HTMLAnchorElement>(null);

  // Se a área de transferência não estiver disponível, seleciona o e-mail para cópia manual
  const copyEmail = async () => {
    const ok = await copy(socialLinks.email);
    if (ok || !emailRef.current) return;
    const range = document.createRange();
    range.selectNodeContents(emailRef.current);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
  };

  return (
    <section className="section contact" id="contato">
      <svg className="contact-rings" viewBox="0 0 200 200" aria-hidden="true">
        {[40, 62, 84, 98].map(r => (
          <circle key={r} cx="100" cy="100" r={r} />
        ))}
      </svg>

      <div className="container contact-grid">
        <div>
          <h2 className="contact-title">{t.contact.title}</h2>
          <p className="contact-subtitle">{t.contact.subtitle}</p>
        </div>

        <div>
          <div className="contact-email">
            <a href={`mailto:${socialLinks.email}`} ref={emailRef}>
              {socialLinks.email}
            </a>
            <button type="button" className="btn btn-primary" onClick={copyEmail} aria-live="polite">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </div>

          <div className="contact-channels">
            {channels.map(channel => (
              <a key={channel.label} href={channel.href} target="_blank" rel="noopener noreferrer">
                {channel.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
