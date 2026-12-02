import { ArrowUp } from 'lucide-react';
import { profile } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import '../styles/Footer.css';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} · {t.footer.madeWith}
        </span>
        <a href="#inicio" className="footer-top">
          {t.footer.backToTop} <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
};
