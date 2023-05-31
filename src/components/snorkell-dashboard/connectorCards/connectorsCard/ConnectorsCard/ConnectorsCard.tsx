import React from 'react';
import { useTranslation } from 'react-i18next';
import { ConnectorsInfo } from '../ConnectorsInfo/ConnectorsInfo';
import { useResponsive } from '@app/hooks/useResponsive';
import { ConnectorColor } from '@app/constants/config/connectors';
import * as S from './ConnectorsCard.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

interface ConnectorsCardProps {
  name: string;
  value: number;
  prevValue: number;
  color: ConnectorColor;
  Icon: React.FC;
}

export const ConnectorsCard: React.FC<ConnectorsCardProps> = ({ name, value, prevValue, color, Icon }) => {
  const { isTablet: isTabletOrHigher } = useResponsive();

  const { t } = useTranslation();

  return (
    <S.ConnectorsCard padding="0.5rem" $color={color}>
      <BaseRow wrap={false} gutter={[isTabletOrHigher ? 10 : 5, 0]}>
        <BaseCol>
          <S.IconWrapper>
            <S.Icon component={Icon} />
          </S.IconWrapper>
        </BaseCol>

        <BaseCol flex={1}>
          <BaseRow justify="space-between" align="middle" wrap={false}>
            <BaseCol>
              <ConnectorsInfo name={t(name)} value={value} prevValue={prevValue} />
            </BaseCol>
          </BaseRow>
        </BaseCol>
      </BaseRow>
    </S.ConnectorsCard>
  );
};
