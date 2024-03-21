import { useAppDispatch } from '@app/hooks/reduxHooks';
import { setPageState } from '@app/store/slices/pageStateSlice';
import { WithChildrenProps } from '@app/types/generalTypes';
import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export const PageTitle: React.FC<WithChildrenProps> = ({ children }) => {
  const { pathname } = useLocation();
  const dispath = useAppDispatch();

  useEffect(() => {
    dispath(setPageState({ pathname, pageId: children }));
  }, []);

  return (
    <Helmet>
      <title>{children} | Snorkell</title>
    </Helmet>
  );
};
