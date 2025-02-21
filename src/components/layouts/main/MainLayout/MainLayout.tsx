import { useEffect, useState } from 'react';
import { Header } from '@app/components/header/Header';
import MainSider from '../sider/MainSider/MainSider';
import { MainHeader } from '../MainHeader/MainHeader';
import * as S from './MainLayout.styles';
import { Outlet } from 'react-router-dom';
import { MainNavs } from '../MainNav/MainNavs';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { EmailVerification } from '@app/components/dashboard/common/EmailVerification/EmailVerification';
import { fetchUserProfile } from '@app/store/slices/userSlice';

const MainLayout: React.FC = () => {
  const [siderCollapsed, setSiderCollapsed] = useState(true);

  const userIsVerified = useAppSelector((state) => state.user.user?.isVerified);

  const dispatch = useAppDispatch();
  // const user = useAppSelector(state => state.user.user);
  
  // useEffect(() => {
  //   console.log('user', user);
  //   dispatch(fetchUserProfile(user));
  // }, [user, dispatch]);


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
