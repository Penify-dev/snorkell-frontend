import { useTranslation } from 'react-i18next';
import * as S from './ConnectAccountItem.styles';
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

interface ConnectAccountItemProps extends ConfigConnector {
  isCompact?: boolean;
}

/**
 * ConnectAccountItem component for displaying and managing account connections.
 *
 * This component renders a card displaying an account's image, icon, and connection status.
 * It determines if a connection is already created using OAuth details fetched from the user state.
 * If no connection exists, it provides a button to initiate the OAuth process.
 *
 * @param title - The translation key for the account title.
 * @param image - The URL of the account's image.
 * @param Icon - The icon component to display alongside the account name.
 * @param name - The name of the account provider (e.g., 'google', 'github').
 * @param isCompact - A boolean indicating whether to render the card in compact mode.
 */
export const ConnectAccountItem: React.FC<ConnectAccountItemProps> = ({ title, image, Icon, name, isCompact = false }) => {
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
    <S.Card padding={0} $img={image} bordered={isConnectionCreated} $isCompact={isCompact}>
      <S.AccountImage src={image} alt="account" $isCompact={isCompact} />
      {!isConnectionCreated && (
        <S.ConnectButton type="dashed" onClick={() => handleOauthSubmit(queryParams, providerLoginUrl, isDesktop)} $isCompact={isCompact}>
          {t('common.connect')}
        </S.ConnectButton>
      )}
      <S.AccountInfo $isCompact={isCompact}>
        <S.IconAvatarWrapper $isCompact={isCompact}>
          <BaseAvatar shape="circle" size={isCompact ? 48 : 64} src={<Icon />} alt="icon" />
        </S.IconAvatarWrapper>

        <S.InfoRow>
          <S.Title level={5}>{t(title)}</S.Title>
        </S.InfoRow>
      </S.AccountInfo>
    </S.Card>
  );
};
