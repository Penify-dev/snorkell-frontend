import React, { useMemo } from 'react';
import { BaseCollapseProps } from '@app/components/common/BaseCollapse/BaseCollapse';
import { DropdownCollapse } from '@app/components/header/Header.styles';
import { useTranslation } from 'react-i18next';
import { ThemePicker } from '../ThemePicker/ThemePicker';
import * as S from './SettingsOverlay.styles';
import { CurrencyPicker } from '../ThemePicker/CurrencyPicker';
import { BgColorsOutlined, DollarOutlined } from '@ant-design/icons';

export const SettingsOverlay: React.FC = ({ ...props }) => {
  const { t } = useTranslation();

  const items: BaseCollapseProps['items'] = useMemo(
    () => [
      {
        label: (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            fontWeight: 500,
            color: 'var(--heading-color)'
          }}>
            <BgColorsOutlined />
            {t('header.changeTheme', 'Theme')}
          </div>
        ),
        key: 'themePicker',
        children: <ThemePicker />,
      },
      {
        label: (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            fontWeight: 500,
            color: 'var(--heading-color)'
          }}>
            <DollarOutlined />
            {t('header.changeCurrency', 'Currency')}
          </div>
        ),
        key: 'currencyPicker',
        children: <CurrencyPicker />,
      },
    ],
    [t],
  );

  return (
    <S.SettingsOverlayMenu {...props}>
      <S.SettingsHeader>
        {t('header.settings', 'Settings')}
      </S.SettingsHeader>
      <DropdownCollapse 
        bordered={false} 
        expandIconPosition='end' 
        ghost 
        defaultActiveKey={['currencyPicker']} 
        items={items} 
      />
    </S.SettingsOverlayMenu>
  );
};
