import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { siteConfig } from '../config';
import { translations, type Language, type Translation } from '../i18n/translations';

const STORAGE_KEY = 'language';

interface LanguageContextType {
  language: Language;
  t: Translation;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const isLanguage = (value: unknown): value is Language => value === 'pt' || value === 'en';

// Primeira visita usa o idioma padrão do site; depois vale a escolha salva
const getInitialLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // armazenamento indisponível
  }
  return siteConfig.defaultLanguage;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = t.locale;
    document.title = t.meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // armazenamento indisponível
    }
  }, [language, t]);

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de LanguageProvider');
  }
  return context;
};
