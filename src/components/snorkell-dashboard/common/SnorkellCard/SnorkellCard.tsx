import React from 'react';
import { BaseCardProps } from '@app/components/common/BaseCard/BaseCard';
import * as S from './SnorkellCard.styles';

interface SnorkellCardProps extends BaseCardProps {
  isSider?: boolean;
}

export const SnorkellCard: React.FC<SnorkellCardProps> = ({ isSider = false, ...props }) => {
  return <S.Card $isSider={isSider} autoHeight={false} padding={[24, 20]} {...props} />;
};
