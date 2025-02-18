// ConnectAccountItem.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import { ConfigConnector } from '@app/constants/config/connectors';
import { useAppSelector } from '@app/hooks/reduxHooks';
import {
  GITHUB_CONNECTOR_URL,
  GITHUB_OAUTH_URL,
  GOOGLE_CONNECTOR_URL,
  GOOGLE_OAUTH_URL,
  handleOauthSubmit,
} from '@app/constants/oauthHandler';
import { useResponsive } from '@app/hooks/useResponsive';

/* Import the smaller styles */
import * as S from './ConnectAccountItem.styles';

export const ConnectAccountItem: React.FC<ConfigConnector> = ({ title, image, Icon, name }) => {
  const { t } = useTranslation();
  const { isDesktop } = useResponsive();
  const user = useAppSelector((state) => state.user.user);
  const token = useAppSelector((state) => state.auth.token);

  const getOAuthDetails = (name: string) => {
    if (name === 'google') {
      return {
        isConnectionCreated: Boolean(user?.googleLoginId),
        providerLoginUrl: GOOGLE_OAUTH_URL,
        queryParams: {
          redirect_uri: GOOGLE_CONNECTOR_URL,
          state: token || '',
        },
      };
    } else {
      return {
        isConnectionCreated: Boolean(user?.githubLoginId),
        providerLoginUrl: GITHUB_OAUTH_URL,
        queryParams: {
          redirect_uri: GITHUB_CONNECTOR_URL,
          state: token || '',
        },
      };
    }
  };

  const { isConnectionCreated, providerLoginUrl, queryParams } = getOAuthDetails(name);

  return (
    <S.Card bordered={isConnectionCreated}>
      <S.AccountImage src={image} alt={title} />

      {/* Only show button if not connected */}
      {!isConnectionCreated && (
        <S.ConnectButton onClick={() => handleOauthSubmit(queryParams, providerLoginUrl, isDesktop)}>
          {t('common.connect')}
        </S.ConnectButton>
      )}

      <S.AccountInfo>
        <S.IconAvatarWrapper>
          <BaseAvatar shape="circle" size={32} src={<Icon />} alt={`${name}-icon`} />
        </S.IconAvatarWrapper>

        <S.InfoRow>
          <S.Title level={5}>{t(title)}</S.Title>
        </S.InfoRow>
      </S.AccountInfo>
    </S.Card>
  );
};
