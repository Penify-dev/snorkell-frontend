import React from 'react';
import { Typography } from 'antd';
import { ProfileDropdown } from '../components/profileDropdown/ProfileDropdown/ProfileDropdown';
import { SettingsDropdown } from '../components/settingsDropdown/SettingsDropdown';
import * as S from '../Header.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';

export const DesktopHeader: React.FC = () => {
  const { pageId } = useAppSelector((state) => state.pageState);

  const { Title } = Typography;

  return (
    <BaseRow justify="space-between" align="middle">
      <S.TitleColumn xl={16} xxl={17}>
        <BaseRow align="middle">
          <Title style={{ 
            fontSize: '1.5rem',
            color: '#e0e0e0',
            margin: 0,
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3), -1px -1px 0 rgba(255, 255, 255, 0.1)'
          }}>
            {pageId}
          </Title>
        </BaseRow>
      </S.TitleColumn>

      <S.ProfileColumn xl={8} xxl={7}>
        <BaseRow align="middle" justify="end" gutter={[16, 0]}>
          <BaseCol>
            <S.HeaderAction>
              <SettingsDropdown />
            </S.HeaderAction>
          </BaseCol>
          
          <BaseCol>
            <S.HeaderAction>
              <ProfileDropdown />
            </S.HeaderAction>
          </BaseCol>
        </BaseRow>
      </S.ProfileColumn>
    </BaseRow>
  );
};
