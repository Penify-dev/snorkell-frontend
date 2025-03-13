import { CrownOutlined, GithubOutlined, LinkOutlined } from '@ant-design/icons';
import { GitAppUsageType, PlanType, getGitApp } from '@app/api/analytics.api';
import { useFeedback } from '@app/hooks/useFeedback';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { Flex } from 'antd';
import Title from 'antd/es/typography/Title';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import { DashboardTabs } from '../DashboardTabs/DashboardTabs';
import { DashboardTerminal } from '../DashboardTerminal/DashboardTerminal';

// A container to give a subtle, premium background and some padding.
const PremiumContainer = styled.div`
  background: linear-gradient(to bottom, #f7f7f7, #eeeeee);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
`;

// A container for the header (title + buttons).
// Add a subtle border or bottom separation, which can help with a premium separation of sections.
const HeaderContainer = styled(Flex)`
  padding-bottom: 1rem;
  border-bottom: 1px solid #d9d9d9;
  margin-bottom: 1.5rem;
`;

const StyledBaseSpace = styled(BaseSpace)`
  .dashboard-crown-icon {
    font-size: 30px !important;
    /* Metallic silver or gold accent. You can swap #c0c0c0 (silver) with #FFD700 (gold) */
    color: #c0c0c0;
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: #a8a8a8;
      transform: scale(1.1);
    }
  }

  .dashboard-link-icon {
    font-size: 28px !important;
    color: #6c6c6c;
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: #4f4f4f;
      transform: scale(1.05);
    }
  }

  .ant-btn-disabled .dashboard-link-icon {
    color: #00000040;
    transform: none;
  }

  .dashboard-git-icon {
    font-size: 28px !important;
    color: #6c6c6c;
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: #4f4f4f;
      transform: scale(1.05);
    }
  }
`;

export const DashboardContent: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const navigate = useNavigate();
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();

  const [premiumType, setPremiumType] = useState<Boolean>(params.has('premium'));
  const [repo, setRepo] = useState<GitAppUsageType>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getGitApp(orgName || '', repoName || '', 'GITHUB')
      .then((resp) => {
        setRepo(resp);
        if ([PlanType.PREMIUM, PlanType.PRO].includes(resp.plan_type)) {
          setPremiumType(true);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [orgName, repoName]);

  const handleRouteChange = () => {
    navigate(`/profile/payments?accept_payment=${orgName}/${repoName}`);
  };

  if (isLoading) {
    return (
      <Flex align="center" justify="center" style={{ margin: '28px 0' }}>
        <BaseSpin size="large" />
      </Flex>
    );
  }

  return (
    <PremiumContainer>
      <HeaderContainer justify="space-between" align="center" wrap="wrap" gap=".75rem">
        <Title level={4} style={{ marginBottom: '0' }}>
          {orgName}/{repoName}
        </Title>

        <StyledBaseSpace size="middle">
          {/* Show the premium crown if the user is not premium */}
          {!premiumType && (
            <BaseTooltip
              placement="topRight"
              title={t('dashboard.premiumBtnInfo')}
              color={theme.primary6}
            >
              <BaseButton
                type="text"
                size="small"
                icon={<CrownOutlined className="dashboard-crown-icon" />}
                onClick={handleRouteChange}
              />
            </BaseTooltip>
          )}

          {/* Netlify link (if available) */}
          <BaseTooltip
            placement="topRight"
            title={repo?.netlify?.site_url ? t('dashboard.archUrl') : t('dashboard.archUrlUnavailable')}
            color={theme.primary6}
            overlayStyle={{ maxWidth: '280px' }}
          >
            <BaseButton
              type="link"
              href={repo?.netlify?.site_url || '#'}
              target={repo?.netlify?.site_url ? '_blank' : '_self'}
              rel={repo?.netlify?.site_url ? 'noopener noreferrer' : ''}
              size="small"
              icon={<LinkOutlined className="dashboard-link-icon" />}
              disabled={!repo?.netlify?.site_url}
            />
          </BaseTooltip>

          {/* GitHub link */}
          <BaseTooltip placement="topRight" title={t('dashboard.gitUrl')} color={theme.primary6}>
            <BaseButton
              type="link"
              href={`https://github.com/${orgName}/${repoName}`}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              icon={<GithubOutlined className="dashboard-git-icon" />}
            />
          </BaseTooltip>
        </StyledBaseSpace>
      </HeaderContainer>

      {/* The rest of your Dashboard content */}
      {repo && <DashboardTerminal repoDetails={repo}/>}
    </PremiumContainer>
  );
};
