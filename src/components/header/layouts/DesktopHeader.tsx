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
        <BaseRow justify="space-between">
          <BaseCol xl={15} xxl={12}>
            <Title style={{ fontSize: '1.5rem' }}>{pageId}</Title>
          </BaseCol>
        </BaseRow>
      </S.TitleColumn>

      <S.ProfileColumn xl={8} xxl={7}>
        <BaseRow align="middle" justify="end" gutter={[5, 5]}>
          <BaseCol>
            <BaseRow gutter={[{ xxl: 5 }, { xxl: 5 }]}>
              <BaseCol>
                <SettingsDropdown />
              </BaseCol>
            </BaseRow>
          </BaseCol>

          <BaseCol>
            <ProfileDropdown />
          </BaseCol>
        </BaseRow>
      </S.ProfileColumn>
    </BaseRow>
  );
};
