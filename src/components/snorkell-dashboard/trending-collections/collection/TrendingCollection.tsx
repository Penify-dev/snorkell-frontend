import React from 'react';
import { useTranslation } from 'react-i18next';
import { formatNumberWithCommas, getCurrencyPrice } from '@app/utils/utils';
import { TrendingActivity } from '@app/api/activity.api';
import { CurrencyTypeEnum } from '@app/interfaces/interfaces';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import * as S from './TrendingCollection.styles';
import { ConfigConnector } from 'constants/config/connectors';

export const TrendingCollection: React.FC<ConfigConnector> = ({ title, image, name, Icon }) => {
  const { t } = useTranslation();
  const CustomCollectionSvg = <Icon />;
  return (
    <S.Card padding={0} $img={image}>
      <S.CollectionImage src={image} alt="suman" />
      <S.ConnectButton type="ghost">{t('snorkell-dashboard.connect')}</S.ConnectButton>
      <S.SnorkellCollectionInfo>
        <S.AuthorAvatarWrapper>
          <BaseAvatar shape="circle" size={64} src={CustomCollectionSvg} alt={name} />
        </S.AuthorAvatarWrapper>
        <S.InfoRow>
          <S.Title level={5}>{t(title)}</S.Title>
        </S.InfoRow>
        {/* <S.InfoRow>
          <S.OwnerText>
            {t('nft.by')} {name}
          </S.OwnerText>
        </S.InfoRow> */}
      </S.SnorkellCollectionInfo>
    </S.Card>
  );
};
