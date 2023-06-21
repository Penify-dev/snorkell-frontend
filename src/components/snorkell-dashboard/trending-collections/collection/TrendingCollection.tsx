import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import * as S from './TrendingCollection.styles';
import { ConfigConnector } from 'constants/config/connectors';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doGoogleLogin } from '@app/store/slices/authSlice';

export const TrendingCollection: React.FC<ConfigConnector> = ({ title, image, name, Icon }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const CustomCollectionSvg = <Icon />;
  const [isLoading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    const values = { email: 'suman', password: 'sdfdsfd' };
    dispatch(doGoogleLogin(values))
      .unwrap()
      .then(() => {
        console.log('success');
      })
      .catch((err) => {
        console.error({ message: err.message });
        setLoading(false);
      });
  };
  return (
    <S.Card padding={0} $img={image}>
      <S.CollectionImage src={image} alt="suman" />
      <S.ConnectButton type="ghost" onClick={handleSubmit}>
        {t('snorkell-dashboard.connect')}
      </S.ConnectButton>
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
