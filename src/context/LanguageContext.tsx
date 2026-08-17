import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations } from '../lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => any;
}

const STORAGE_KEY = 'storybook_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'de') {
      return saved;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  const t = (key: string, params?: Record<string, string | number>): any => {
    const keys = key.split('.');
    let dict: any = translations[language] || translations['en'];
    let fallbackDict: any = translations['en'];

    let result: any = dict;
    let fallbackResult: any = fallbackDict;

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        result = undefined;
      }

      if (fallbackResult && typeof fallbackResult === 'object' && k in fallbackResult) {
        fallbackResult = fallbackResult[k];
      } else {
        fallbackResult = undefined;
      }
    }

    if (Array.isArray(result)) return result;
    if (Array.isArray(fallbackResult)) return fallbackResult;
    if (result && typeof result === 'object') return result;
    if (fallbackResult && typeof fallbackResult === 'object') return fallbackResult;

    let templateString = typeof result === 'string' ? result : (typeof fallbackResult === 'string' ? fallbackResult : key);

    if (params && typeof templateString === 'string') {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        templateString = templateString.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue));
      });
    }

    return templateString;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslation = useLanguage;

