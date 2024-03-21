import { WithChildrenProps } from '@app/types/generalTypes';
import React from 'react';
import { Header } from './MainHeader.styles';

export const MainHeader: React.FC<WithChildrenProps> = ({ children }) => {
  return <Header>{children}</Header>;
};
