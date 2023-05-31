import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import React, { PropsWithChildren } from 'react';
import * as S from './SnorkellCardHeader.styles';

interface SnorkellCardHeaderProps {
  title: string;
}

export const SnorkellCardHeader: React.FC<PropsWithChildren<SnorkellCardHeaderProps>> = ({ title, children }) => {
  return (
    <S.WrapperRow justify="space-between">
      <BaseCol>
        <S.Title level={5}>{title}</S.Title>
      </BaseCol>

      {children && <BaseCol>{children}</BaseCol>}
    </S.WrapperRow>
  );
};
