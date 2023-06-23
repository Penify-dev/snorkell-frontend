import React from 'react';
import { useTranslation } from 'react-i18next';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import * as S from './TrendingCollection.styles';
import { ConfigConnector } from 'constants/config/connectors';
import { useAppSelector } from '@app/hooks/reduxHooks';
import {
  GITHUB_CONNECTOR_URL,
  GITHUB_OAUTH_URL,
  GOOGLE_CONNECTOR_URL,
  GOOGLE_OAUTH_URL,
  handleOauthSubmit,
} from '@app/constants/oauthHandler';
import { useResponsive } from '@app/hooks/useResponsive';

export const TrendingCollection: React.FC<ConfigConnector> = ({ title, image, name, Icon }) => {
  const { t } = useTranslation();
  const CustomCollectionSvg = <Icon />;
  const user = useAppSelector((state) => state.user.user);
  const { isDesktop } = useResponsive();
  const currenToken = useAppSelector((state) => state.auth.token) as string;
  const [isConnectionCreated, providerLoginUrl, queryParams] = ((name: string) => {
    switch (name) {
      case 'google':
        return [
          user?.googleLoginId !== null,
          GOOGLE_OAUTH_URL,
          { redirect_uri: GOOGLE_CONNECTOR_URL, state: currenToken },
        ];
      case 'github':
        return [
          user?.githubLoginId !== null,
          GITHUB_OAUTH_URL,
          { redirect_uri: GITHUB_CONNECTOR_URL, state: currenToken },
        ];
      default:
        return [user?.intellijLoginId !== null, '', { redirect_uri: '', state: currenToken }];
    }
  })(name);
  return (
    <S.Card padding={0} $img={image} style={{ border: isConnectionCreated ? '3px solid green' : '' }}>
      <S.CollectionImage src={image} alt="suman" />
      {!isConnectionCreated && (
        <S.ConnectButton type="ghost" onClick={() => handleOauthSubmit(queryParams, providerLoginUrl, isDesktop)}>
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
