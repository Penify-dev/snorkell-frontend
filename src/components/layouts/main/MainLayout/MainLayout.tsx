import React, { useState } from 'react';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { Outlet } from 'react-router-dom';
import { EmailVerification } from '@app/components/dashboard/common/EmailVerification/EmailVerification';
import { Header } from '@app/components/header/Header';

import MainSider from '../sider/MainSider/MainSider';
import MainContent from '../MainContent/MainContent';
import { MainHeader } from '../MainHeader/MainHeader';
import { MainNavs } from '../MainNav/MainNavs';

import * as S from './MainLayout.styles';

const MainLayout: React.FC = () => {
  const [siderCollapsed, setSiderCollapsed] = useState(true);
  const userIsVerified = useAppSelector((state) => state.user.user?.isVerified);

  const toggleSider = () => setSiderCollapsed(!siderCollapsed);

  return (
    <S.LayoutMaster>
      <MainSider isCollapsed={siderCollapsed} setCollapsed={setSiderCollapsed} />

      <S.LayoutMain>
        <S.HeaderWrapper style={{ marginBottom: userIsVerified ? '0px' : '24px' }}>
          <MainHeader>
            <EmailVerification />
            <Header toggleSider={toggleSider} isSiderOpened={!siderCollapsed} />
          </MainHeader>
        </S.HeaderWrapper>

        <S.NavWrapper>
          <MainNavs />
        </S.NavWrapper>

        <S.ContentWrapper>
          <Outlet />
        </S.ContentWrapper>
      </S.LayoutMain>
    </S.LayoutMaster>
  );
};

export default MainLayout;
