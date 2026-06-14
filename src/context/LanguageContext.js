import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { en, tr } from '../locales';

export const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // Default to English
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('@language_preference');
        if (savedLanguage) {
          setLanguage(savedLanguage);
        }
      } catch (e) {
        console.error('Failed to load language preference', e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadLanguage();
  }, []);

  const changeLanguage = async (newLang) => {
    setLanguage(newLang);
    try {
      await AsyncStorage.setItem('@language_preference', newLang);
    } catch (e) {
      console.error('Failed to save language preference', e);
    }
  };

  const t = (key) => {
    const dict = language === 'tr' ? tr : en;
    return dict[key] || key;
  };

  if (!isLoaded) return null;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
