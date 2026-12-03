import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import avatarImg from '../assets/logo_temporary.png';
import { profile } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScroll } from '../hooks/useScroll';
import { LanguageSwitch } from './LanguageSwitch';
import '../styles/Header.css';

// Ids das seções navegáveis, na ordem do menu (os textos ficam em translations.ts: header.nav)
const sectionIds = ['experiencia', 'projetos', 'stack', 'contato'] as const;
type SectionId = (typeof sectionIds)[number];

const DESKTOP_QUERY = '(min-width: 861px)';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { t, language } = useLanguage();
  const { progress, isScrolled } = useScroll();
  const active = useActiveSection(sectionIds);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  // Posiciona a "pílula" atrás do link da seção ativa
  useLayoutEffect(() => {
    const updatePill = () => {
      const link = active ? linkRefs.current[active as SectionId] : null;
      setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [active, language]);

  // Fecha o menu mobile com Esc ou ao voltar para a largura de desktop
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const close = () => setIsMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onChange = (e: MediaQueryListEvent) => e.matches && close();

    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onChange);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const headerClass = ['header', isScrolled && 'is-scrolled', isMenuOpen && 'is-menu-open'].filter(Boolean).join(' ');

  return (
    <header className={headerClass}>
      <div className="container header-inner">
        <a href="#inicio" className="brand" onClick={closeMenu}>
          <img src={avatarImg} alt="" />
          <span>{profile.name}</span>
        </a>

        <nav className="nav" aria-label={t.header.navLabel}>
          <span
            className="nav-pill"
            style={pill ? { left: pill.left, width: pill.width, opacity: 1 } : { opacity: 0 }}
            aria-hidden="true"
          />
          {sectionIds.map(id => (
            <a
              key={id}
              href={`#${id}`}
              ref={el => {
                linkRefs.current[id] = el;
              }}
              className={active === id ? 'is-active' : undefined}
              aria-current={active === id ? 'true' : undefined}
            >
              {t.header.nav[id]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitch />
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.header.themeToDark : t.header.themeToLight}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setIsMenuOpen(open => !open)}
            aria-label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line className="menu-line-1" x1="5" y1="8" x2="19" y2="8" />
              <line className="menu-line-2" x1="5" y1="16" x2="19" y2="16" />
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label={t.header.navLabel} hidden={!isMenuOpen}>
        {sectionIds.map(id => (
          <a key={id} href={`#${id}`} onClick={closeMenu}>
            {t.header.nav[id]}
            <ArrowRight size={18} />
          </a>
        ))}
      </nav>

      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
};
