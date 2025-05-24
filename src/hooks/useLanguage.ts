import { Dates } from '@app/constants/Dates';
import { LanguageType } from '@app/interfaces/interfaces';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const localLanguage = (localStorage.getItem('lng') as LanguageType) || 'en';

export const useLanguage = (): { language: LanguageType; setLanguage: (locale: LanguageType) => Promise<void> } => {
  // Default language in case i18n is not initialized yet
  const [language, setLanguageState] = useState<LanguageType>(localLanguage);
  const { i18n } = useTranslation();

  const handleChangeLanguage = useCallback(
    async (locale: LanguageType) => {
      try {
        Dates.setLocale(locale);
        localStorage.setItem('lng', locale);
        
        // Check if i18n and changeLanguage are properly initialized before calling
        if (i18n && typeof i18n.changeLanguage === 'function') {
          await i18n.changeLanguage(locale);
        } else {
          console.warn('i18n.changeLanguage is not available yet');
        }
        
        setLanguageState(locale);
      } catch (error) {
        console.error('Error changing language:', error);
      }
    },
    [i18n],
  );

  useEffect(() => {
    if (i18n && typeof i18n.changeLanguage === 'function' && localLanguage) {
      handleChangeLanguage(localLanguage);
    }
  }, [handleChangeLanguage, i18n]);

  return useMemo(
    () => ({ language: language, setLanguage: handleChangeLanguage }),
    [handleChangeLanguage, language],
  );
};
