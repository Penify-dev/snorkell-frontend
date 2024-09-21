import React from 'react';
import { useTranslation } from 'react-i18next';
import notFoundImg from '@app/assets/images/nothing-found.webp';
import * as S from './NotFound.styles';
import { BaseImage } from '../BaseImage/BaseImage';

type NotFoundProps = {
  title?: string;
};
export const NotFound: React.FC<NotFoundProps> = ({ title }) => {
  const { t } = useTranslation();

  return (
    <S.NotFoundWrapper>
      <S.ImgWrapper>
        <BaseImage src={notFoundImg} alt="Not found" preview={false} />
      </S.ImgWrapper>
      <S.Text>{title ?? t('common.notFound')}</S.Text>
    </S.NotFoundWrapper>
  );
};
