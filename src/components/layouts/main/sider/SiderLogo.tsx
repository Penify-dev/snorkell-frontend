import React from 'react';
import * as S from './MainSider/MainSider.styles';
import { RightOutlined } from '@ant-design/icons';
import { useResponsive } from '@app/hooks/useResponsive';
import darkLogo from '@app/assets/penify-dark-logo.png';
import lightLogo from '@app/assets/penify-light-logo.png';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@app/hooks/reduxHooks';

interface SiderLogoProps {
  isSiderCollapsed: boolean;
  toggleSider: () => void;
}
export const SiderLogo: React.FC<SiderLogoProps> = ({ isSiderCollapsed, toggleSider }) => {
  const { tabletOnly } = useResponsive();
  const { t } = useTranslation();

  const isDark = useAppSelector((state) => state.theme.theme) === 'dark';
  const logo = isDark ? darkLogo : lightLogo;

  return (
    <S.SiderLogoDiv>
      <S.SiderLogoLink to="/">
        <img src={logo} alt="brand icon" height={40} />
        {!isSiderCollapsed && <span style={{ 
          marginLeft: '8px', 
          fontSize: '16px', 
          fontWeight: 600, 
          color: isDark ? '#fff' : 'rgba(0, 0, 0, 0.85)' 
        }}>
          {t('sidebar.title')}
        </span>}
      </S.SiderLogoLink>
      {tabletOnly && (
        <S.CollapseButton
          shape="circle"
          size="small"
          $isCollapsed={isSiderCollapsed}
          icon={<RightOutlined rotate={isSiderCollapsed ? 0 : 180} />}
          onClick={toggleSider}
        />
      )}
    </S.SiderLogoDiv>
  );
};
