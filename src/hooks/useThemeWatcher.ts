import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from './reduxHooks';
import { setTheme } from '@app/store/slices/themeSlice';

export const useThemeWatcher = (): void => {
  const dispatch = useAppDispatch();
  dispatch(setTheme('light'));
  const theme = useAppSelector((state) => state.theme.theme);
  const root = useRef(document.querySelector(':root'));
  

  useEffect(() => {
    const html = root.current;
    if (html) {
      html.setAttribute('data-no-transition', '');
      html.setAttribute('data-theme', theme);
      // remove transition after layout update
      requestAnimationFrame(() => {
        html.removeAttribute('data-no-transition');
      });
    }
  }, [theme]);
};
