import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import * as S from './TrendingCollection.styles';
import { ConfigConnector } from 'constants/config/connectors';
import { useAppSelector } from '@app/hooks/reduxHooks';

export const TrendingCollection: React.FC<ConfigConnector> = ({ title, image, name, Icon }) => {
  const { t } = useTranslation();
  const CustomCollectionSvg = <Icon />;
  const [, setLoading] = useState(false);
  const user = useAppSelector((state) => state.user.user);

  const handleSubmit = () => {
    setLoading(true);
    const loginMechanism: Record<string, string> = {
      google: '/api/google/login',
      github: 'api/github/login',
    };
    const loginUrl: string = loginMechanism[name];
    window.location.href = loginUrl;
  };
  const isConnectionCreated = ((name: string) => {
    switch (name) {
      case 'google':
        return user?.googleLoginId !== null;
      case 'github':
        return user?.githubLoginId !== null;
      case 'intellij':
        return user?.intellijLoginId !== null;
    }
  })(name);
  return (
    <S.Card padding={0} $img={image} style={{ border: isConnectionCreated ? '3px solid green' : '' }}>
      <S.CollectionImage src={image} alt="suman" />
      {!isConnectionCreated && (
        <S.ConnectButton type="ghost" onClick={handleSubmit}>
          {t('snorkell-dashboard.connect')}
        </S.ConnectButton>
      )}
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
