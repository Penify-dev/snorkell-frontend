// ProfileLayout.tsx
import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LeftOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { ProfileInfo } from '@app/components/profile/profileCard/ProfileInfo/ProfileInfo';
import { ProfileNav } from '@app/components/profile/profileCard/ProfileNav/ProfileNav';
import { useResponsive } from '@app/hooks/useResponsive';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { ProfileLayoutContainer } from './ProfileLayout.styles'; // <-- import your new container

import styled from 'styled-components';

const ProfileCard = styled(BaseCard)`
  /* Override or combine with your existing neumorphic styles. */
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.3) 0%, rgba(30, 30, 30, 0.6) 100%);
  border-radius: 16px;
  border: none;
  box-shadow:
    8px 8px 20px rgba(0, 0, 0, 0.4),
    -8px -8px 20px rgba(255, 255, 255, 0.04);

  /* Light lift on hover */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  &:hover {
    transform: translateY(-3px);
    box-shadow:
      12px 12px 30px rgba(0, 0, 0, 0.45),
      -12px -12px 30px rgba(255, 255, 255, 0.06);
  }

  /* Because the background is dark, ensure internal text is light */
  color: #ffffff;
`;

const Btn = styled(BaseButton)`
  font-size: ${({ theme }) => theme.fontSizes.md};
  margin-bottom: 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  padding: 0;
  height: unset;
  color: ${({ theme }) => theme.secondary};
  background: linear-gradient(145deg, #2d2d2d, #1a1a1a);
  border: none;
  box-shadow: 
    4px 4px 8px rgba(0, 0, 0, 0.2),
    -4px -4px 8px rgba(255, 255, 255, 0.05);
  
  &:hover {
    box-shadow: 
      2px 2px 4px rgba(0, 0, 0, 0.2),
      -2px -2px 4px rgba(255, 255, 255, 0.05);
    transform: translateY(1px);
  }
`;

const ProfileLayout: React.FC = () => {
  const user = useAppSelector((state) => state.user.user);

  const { t } = useTranslation();
  const { isTablet: isTabletOrHigher, mobileOnly } = useResponsive();
  const location = useLocation();
  const navigate = useNavigate();

  const { isTablet } = useResponsive();

  const isTitleShown = isTabletOrHigher || (mobileOnly && location.pathname === '/profile');
  const isMenuShown = isTabletOrHigher || (mobileOnly && location.pathname !== '/profile');

  useEffect(() => {
    if (isTablet && location.pathname === '/profile') {
      navigate('personal-info');
    }
  }, [isTablet, location.pathname, navigate]);

  return (
    <ProfileLayoutContainer> {/* <--- Use the new background container */}
      <PageTitle>{t('profilePage.title')}</PageTitle>

      {/* Mobile "Back" button if needed */}
      {!isTitleShown && (
        <Btn icon={<LeftOutlined />} type="text" onClick={() => navigate('/profile')}>
          {t('auth.common.back')}
        </Btn>
      )}

      <BaseRow gutter={[30, 30]}>
        {isTitleShown && (
          <BaseCol xs={24} md={24} xl={8}>
            {/* Neumorphic card in a dark theme */}
            <ProfileCard>
              <BaseRow gutter={[30, 30]}>
                <BaseCol xs={24} md={12} xl={24}>
                  <ProfileInfo profileData={user} />
                </BaseCol>
                <BaseCol xs={24} md={12} xl={24}>
                  <ProfileNav />
                </BaseCol>
              </BaseRow>
            </ProfileCard>
          </BaseCol>
        )}

        {isMenuShown && (
          <BaseCol xs={24} md={24} xl={16}>
            <Outlet />
          </BaseCol>
        )}
      </BaseRow>
    </ProfileLayoutContainer>
  );
};

export default ProfileLayout;
