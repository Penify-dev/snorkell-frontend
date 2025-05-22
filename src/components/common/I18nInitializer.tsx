import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

interface I18nInitializerProps {
  children: React.ReactNode;
}

/**
 * This component ensures i18n is properly initialized before rendering children
 */
export const I18nInitializer: React.FC<I18nInitializerProps> = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const { i18n: i18nInstance } = useTranslation();

  useEffect(() => {
    const checkInitialization = () => {
      if (i18nInstance && typeof i18nInstance.changeLanguage === 'function') {
        setIsInitialized(true);
      } else {
        // If not initialized yet, check again in a short interval
        setTimeout(checkInitialization, 50);
      }
    };

    checkInitialization();
  }, [i18nInstance]);

  if (!isInitialized) {
    // You could return a loading indicator here if needed
    return null;
  }

  return <>{children}</>;
};
