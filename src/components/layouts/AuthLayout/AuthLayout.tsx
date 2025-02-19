import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './AuthLayout.styles';
import { PenifyIntroScene } from './PenifyIntroScene';

const AuthLayout: React.FC = () => {
  return (
    <S.Wrapper>
      <S.BackgroundWrapper>
      <PenifyIntroScene />
        <S.LoginWrapper>
          <Outlet />
        </S.LoginWrapper>
      </S.BackgroundWrapper>
    </S.Wrapper>
  );
};

export default AuthLayout;
