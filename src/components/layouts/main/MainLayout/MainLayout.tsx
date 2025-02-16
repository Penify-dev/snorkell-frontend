import { useState } from 'react';
import { Header } from '@app/components/header/Header';
import MainSider from '../sider/MainSider/MainSider';
import MainContent from '../MainContent/MainContent';
import { MainHeader } from '../MainHeader/MainHeader';
import * as S from './MainLayout.styles';
import { Outlet } from 'react-router-dom';
import { MainNavs } from '../MainNav/MainNavs';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { EmailVerification } from '@app/components/dashboard/common/EmailVerification/EmailVerification';

const MainLayout: React.FC = () => {
  const [siderCollapsed, setSiderCollapsed] = useState(true);

  const userIsVerified = useAppSelector((state) => state.user.user?.isVerified);

  const toggleSider = () => setSiderCollapsed(!siderCollapsed);

  return (
    <S.LayoutMaster>
      <MainSider isCollapsed={siderCollapsed} setCollapsed={setSiderCollapsed} />
      <S.LayoutMain>
        <div style={!userIsVerified ? { marginBottom: '24px' } : { marginBottom: '0px' }}>
          <MainHeader>
            <EmailVerification />
            <Header toggleSider={toggleSider} isSiderOpened={!siderCollapsed} />
          </MainHeader>
        </div>

        <MainNavs />

        <S.MainContent id="main-content">
          <div>
            <Outlet />
          </div>
        </S.MainContent>
      </S.LayoutMain>
    </S.LayoutMaster>
  );
};

export default MainLayout;
