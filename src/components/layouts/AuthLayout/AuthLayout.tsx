import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './AuthLayout.styles';
import { ThreeBirdsScene } from './ThreeBirdsScene';

const AuthLayout: React.FC = () => {
  return (
    <S.Wrapper>
      <S.BackgroundWrapper>
      <ThreeBirdsScene />
        <S.LoginWrapper>
          <Outlet />
        </S.LoginWrapper>
      </S.BackgroundWrapper>
    </S.Wrapper>
  );
};

export default AuthLayout;
