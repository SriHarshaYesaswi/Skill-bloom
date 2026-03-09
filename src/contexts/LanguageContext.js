import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getLanguageByCode } from '../constants/languages';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [translations, setTranslations] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Load translations for the current language
  const loadTranslations = useCallback(async (languageCode) => {
    setIsLoading(true);
    try {
      // Try to import the translation file for this language
      const translationModule = await import(`../translations/${languageCode}.js`).catch(() => {
        // Fall back to English if translation doesn't exist
        console.warn(`Translation file for ${languageCode} not found, falling back to English`);
        return import('../translations/en.js');
      });
      
      setTranslations(translationModule.default || translationModule);
    } catch (error) {
      console.error('Error loading translations:', error);
      // Use empty translations if all else fails
      setTranslations({});
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Change language and load new translations
  const changeLanguage = useCallback(async (languageCode) => {
    if (languageCode !== currentLanguage) {
      setCurrentLanguage(languageCode);
      await loadTranslations(languageCode);

      // Store in localStorage for persistence
      localStorage.setItem('skillbloom_language', languageCode);

      // Update document language attribute
      document.documentElement.lang = languageCode;
    }
  }, [currentLanguage, loadTranslations]);

  // Get translation for a key with fallback
  const t = (key, fallback = key) => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return fallback;
      }
    }
    
    return typeof value === 'string' ? value : fallback;
  };

  // Get language information
  const getLanguageInfo = () => {
    return getLanguageByCode(currentLanguage);
  };

  // Check if language uses right-to-left text direction
  const isRTL = useCallback(() => {
    const rtlLanguages = ['ar', 'he', 'fa', 'ur', 'prs'];
    return rtlLanguages.includes(currentLanguage);
  }, [currentLanguage]);

  // Initialize language from localStorage or browser preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('skillbloom_language');
    const browserLanguage = (navigator.language || 'en').split('-')[0];
    const initialLanguage = savedLanguage || browserLanguage || 'en';

    // call changeLanguage (stable via useCallback)
    changeLanguage(initialLanguage);
  }, [changeLanguage]);

  // Update document direction when language changes
  useEffect(() => {
    document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  }, [isRTL]);

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    getLanguageInfo,
    isRTL,
    isLoading,
    translations
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;