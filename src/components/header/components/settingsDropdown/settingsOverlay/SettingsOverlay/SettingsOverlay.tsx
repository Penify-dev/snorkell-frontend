import React, { useMemo } from 'react';
import { BaseCollapseProps } from '@app/components/common/BaseCollapse/BaseCollapse';
import { DropdownCollapse } from '@app/components/header/Header.styles';
import { useTranslation } from 'react-i18next';
import { ThemePicker } from '../ThemePicker/ThemePicker';
import * as S from './SettingsOverlay.styles';

export const SettingsOverlay: React.FC = ({ ...props }) => {
  const { t } = useTranslation();

  const items: BaseCollapseProps['items'] = useMemo(
    () => [
      {
        label: t('header.changeTheme'),
        key: 'themePicker',
        children: <ThemePicker />,
      },
    ],
    [t],
  );

  return (
    <S.SettingsOverlayMenu {...props}>
      <DropdownCollapse bordered={false} expandIconPosition='end' ghost defaultActiveKey='themePicker' items={items} />
    </S.SettingsOverlayMenu>
  );
};
