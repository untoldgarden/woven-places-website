import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import content from '../content.json';

const SUPPORTED = ['sv', 'en'];
const STORAGE_KEY = 'vavdarum-language';

// Language is picked, in order, from a `?lang=sv|en` query parameter (handy for
// sending someone a direct English link), the visitor's last choice, and
// finally the browser language (Swedish browsers get Swedish, others English).
const initialLanguage = () => {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.includes(fromQuery)) return fromQuery;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(stored)) return stored;
  } catch (e) {
    // Storage can be unavailable (private mode); fall through to the browser language.
  }
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'sv';
  return browser.toLowerCase().startsWith('sv') ? 'sv' : 'en';
};

export const LanguageContext = createContext({ language: 'sv', setLanguage: () => {} });

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(initialLanguage);

  const setLanguage = useCallback((lang) => {
    if (!SUPPORTED.includes(lang)) return;
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Not persisting is fine.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Returns `t`, which picks the current language from a `{ sv, en }` object
// (falling back to Swedish) and always returns a string.
export const useT = () => {
  const { language } = useContext(LanguageContext);
  return useCallback((entry) => (entry && (entry[language] ?? entry.sv)) || '', [language]);
};

// All texts in the current language, built from content/<language>/*.md
// by scripts/content.js. Missing texts already fall back to Swedish there.
export const useContent = () => {
  const { language } = useContext(LanguageContext);
  return content[language] || content.sv;
};
