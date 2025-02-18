import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@app/hooks/reduxHooks';
import {
  GITHUB_CONNECTOR_URL,
  GITHUB_OAUTH_URL,
  GOOGLE_CONNECTOR_URL,
  GOOGLE_OAUTH_URL,
  handleOauthSubmit,
} from '@app/constants/oauthHandler';
import { useResponsive } from '@app/hooks/useResponsive';
import { ConfigConnector } from '@app/constants/config/connectors';
import * as S from './ConnectAccountItem.styles';

export const ConnectAccountItem: React.FC<ConfigConnector> = ({ title, image, Icon, name }) => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user.user);
  const token = useAppSelector((state) => state.auth.token);
  const { isDesktop } = useResponsive();

  /** Determine if user is connected */
  const getOAuthDetails = (n: string) => {
    if (n === 'google') {
      return {
        isConnectionCreated: !!user?.googleLoginId,
        providerLoginUrl: GOOGLE_OAUTH_URL,
        queryParams: {
          redirect_uri: GOOGLE_CONNECTOR_URL,
          state: token || '',
        },
      };
    } else {
      return {
        isConnectionCreated: !!user?.githubLoginId,
        providerLoginUrl: GITHUB_OAUTH_URL,
        queryParams: {
          redirect_uri: GITHUB_CONNECTOR_URL,
          state: token || '',
        },
      };
    }
  };

  const { isConnectionCreated, providerLoginUrl, queryParams } = getOAuthDetails(name);

  const handleClick = () => {
    if (!isConnectionCreated) {
      handleOauthSubmit(queryParams, providerLoginUrl, isDesktop);
    }
  };

  return (
    <S.Card $connected={isConnectionCreated} onClick={handleClick} style={{ padding: '0px' }}>
      {/* We won't show the "image" at all if you want pure icon; 
          Or if you want, you can do <img src={image} alt={title} ... /> here. 
          But let's keep it minimal. */}
      <S.IconWrapper>
        <S.ProviderAvatar shape="circle" src={<Icon />} alt={`${name}-icon`} />
      </S.IconWrapper>

      {/* Subtle text label, if you want: “Google” or “GitHub” */}
      <S.Title>{t(title)}</S.Title>
    </S.Card>
  );
};
