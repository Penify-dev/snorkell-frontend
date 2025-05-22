import React, { useEffect, useState } from 'react';
import { ConfigProvider, App as FeedbackProvider } from 'antd';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from 'styled-components';
import deDe from 'antd/lib/locale/de_DE';
import enUS from 'antd/lib/locale/en_US';
import GlobalStyle from './styles/GlobalStyle';
import { AppRouter } from './components/router/AppRouter';
import { useLanguage } from './hooks/useLanguage';
import { useThemeWatcher } from './hooks/useThemeWatcher';
import { useAppDispatch, useAppSelector } from './hooks/reduxHooks';
import { themeObject } from './styles/themes/themeVariables';
import { getThemeConfig } from './styles/themeConfig';
import { getAntdTypographyOverrides } from './styles/antdTypographyOverrides';
import { trackClicks } from './config/mixpanel';
import { trackGAClicks } from './config/ga';
import { AppTutorial } from './components/tutorial/AppTutorial';
import { reloadUserProfile } from './api/user.api';
import { setUser } from './store/slices/userSlice';
import { I18nInitializer } from './components/common/I18nInitializer';

const App: React.FC = () => {
  const { language } = useLanguage();
  const theme = useAppSelector((state) => state.theme.theme);
  const user = useAppSelector((state) => state.user.user);
  const currentTheme = themeObject[theme];
  const themeConfig = React.useMemo(() => getThemeConfig(currentTheme), [currentTheme]);
  const dispatch = useAppDispatch();
  const [showTutorial, setShowTutorial] = useState(false);

  // Force tutorial to show by default for testing - remove in production
  useEffect(() => {

    // For testing: Forcibly show tutorial regardless of localStorage

    // Uncomment for production:
    if (!user) return;
    console.log('User:');

    reloadUserProfile().then((data) => {
      dispatch(setUser(data));
    });
      
    const tutorialShown = localStorage.getItem('showTutorial');
    if (!tutorialShown) {
      setShowTutorial(true);
    }
  }, [dispatch, user]);

  const handleTutorialClose = () => {
    setShowTutorial(false);
    localStorage.setItem('showTutorial', 'true');
  };

  useEffect(() => {
  }, [showTutorial]);

  useEffect(() => {
    document.addEventListener('click', (event) => trackClicks(event, user));
    return () => document.removeEventListener('click', (event) => trackClicks(event, user));
  }, [user]);

  useEffect(() => {
    document.addEventListener('click', trackGAClicks);
    return () => document.removeEventListener('click', trackGAClicks);
  }, []);

  useThemeWatcher();

  return (
    <ThemeProvider theme={currentTheme}>
      <meta name="theme-color" content={currentTheme.primary} />
      <GlobalStyle />
      <HelmetProvider>
        <ConfigProvider 
          theme={{
            ...themeConfig,
            ...getAntdTypographyOverrides()
          }} 
          locale={language === 'en' ? enUS : deDe}
        >
          <FeedbackProvider>
            <I18nInitializer>
              <AppRouter />
              <AppTutorial isOpen={showTutorial} onClose={handleTutorialClose} />
            </I18nInitializer>
          </FeedbackProvider>
        </ConfigProvider>
      </HelmetProvider>
    </ThemeProvider>
  );
};

export default App;
