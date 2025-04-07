import React, { useEffect, useState } from 'react';
import { ConfigProvider, App as FeedbackProvider } from 'antd';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from 'styled-components';
import deDe from 'antd/lib/locale/de_DE';
import enUS from 'antd/lib/locale/en_US';
import GlobalStyle from './styles/GlobalStyle';
import 'typeface-montserrat';
import 'typeface-lato';
import { AppRouter } from './components/router/AppRouter';
import { useLanguage } from './hooks/useLanguage';
import { useThemeWatcher } from './hooks/useThemeWatcher';
import { useAppDispatch, useAppSelector } from './hooks/reduxHooks';
import { themeObject } from './styles/themes/themeVariables';
import { getThemeConfig } from './styles/themeConfig';
import { trackClicks } from './config/mixpanel';
import { trackGAClicks } from './config/ga';
import { reloadUserProfile } from './api/user.api';
import { setUser } from './store/slices/userSlice';
import { AppTutorial } from './components/tutorial/AppTutorial';

const App: React.FC = () => {
  const { language } = useLanguage();
  const theme = useAppSelector((state) => state.theme.theme);
  const user = useAppSelector(state => state.user.user);
  const currentTheme = themeObject[theme];
  const themeConfig = React.useMemo(() => getThemeConfig(currentTheme), [currentTheme]);
  const dispatch = useAppDispatch();
  const [showTutorial, setShowTutorial] = useState(false);

  // Force tutorial to show by default for testing - remove in production
  useEffect(() => {
    console.log('Tutorial debug - User loaded:', !!user);
    
    // For testing: Forcibly show tutorial regardless of localStorage
    setShowTutorial(true);
    
    // Uncomment for production:
    // if (!user) return;
    // 
    // reloadUserProfile()
    //   .then((data) => {
    //     dispatch(setUser(data));
    //     // Show tutorial based on localStorage
    //     const tutorialShown = localStorage.getItem('showTutorial');
    //     console.log('Tutorial debug - Tutorial previously shown:', !!tutorialShown);
    //     
    //     if (!tutorialShown) {
    //       setShowTutorial(true);
    //     }
    //   })
    //   .catch((err) => console.error(err));
  }, [dispatch, user]);

  const handleTutorialClose = () => {
    console.log('Tutorial completed or skipped');
    setShowTutorial(false);
    localStorage.setItem('showTutorial', 'true');
  };

  useEffect(() => {
    console.log('Tutorial visibility state:', showTutorial);
  }, [showTutorial]);

  useEffect(() => {
    document.addEventListener('click', event => trackClicks(event, user));
    return () => document.removeEventListener('click', event => trackClicks(event, user));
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
        <ConfigProvider theme={themeConfig} locale={language === 'en' ? enUS : deDe}>
          <FeedbackProvider>
            <AppRouter />
            <AppTutorial 
              isOpen={showTutorial} 
              onClose={handleTutorialClose} 
            />
          </FeedbackProvider>
        </ConfigProvider>
      </HelmetProvider>
    </ThemeProvider>
  );
};

export default App;
