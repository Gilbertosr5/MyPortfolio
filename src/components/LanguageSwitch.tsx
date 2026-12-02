import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../i18n/translations';
import { Flag } from './Flag';

const options: Language[] = ['en', 'pt'];

/** Controle segmentado com bandeira e sigla; o destaque desliza até o idioma ativo. */
export const LanguageSwitch = () => {
  const { language, setLanguage, t } = useLanguage();
  const activeIndex = options.indexOf(language);

  return (
    <div className="lang-switch" role="group" aria-label={t.header.languageLabel}>
      <span className="lang-thumb" style={{ transform: `translateX(${activeIndex * 100}%)` }} aria-hidden="true" />
      {options.map(option => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={language === option}
          title={t.header.languages[option]}
          onClick={() => setLanguage(option)}
        >
          <span className="lang-flag">
            <Flag language={option} />
          </span>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
