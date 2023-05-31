import React from 'react';
import * as S from './ConnectorsInfo.styles';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';

interface ConnectorsInfoProps {
  name: string;
  value: number;
  prevValue: number;
}

export const ConnectorsInfo: React.FC<ConnectorsInfoProps> = ({ name }) => {
  return (
    <BaseSpace direction="vertical" size={6}>
      <S.Title>{name}</S.Title>
    </BaseSpace>
  );
};
