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

const StyledBaseSpace = styled(BaseSpace)`
  .dashboard-crown-icon {
    font-size: 30px !important;
    color: #ffa500;

    &:hover {
      color: #ffa500;
    }
  }

  .dashboard-link-icon {
    font-size: 28px !important;
    color: #1890ff;

    &:hover {
      color: #40a9ff;
    }
  }

  .ant-btn-disabled .dashboard-link-icon {
    color: #00000040;
  }

  .dashboard-git-icon {
    font-size: 28px !important;
    color: #3e75c3;

    &:hover {
      color: #305d9c;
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
  // const 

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
    <>
      <Flex justify="space-between" align="center" wrap="wrap" gap=".75rem">
        <Title level={4} style={{ marginBottom: '0' }}>
          {orgName}/{repoName}
        </Title>

        <StyledBaseSpace size="middle">
          {!premiumType && (
            <BaseTooltip placement="topRight" title={t('dashboard.premiumBtnInfo')} color={theme.primary6}>
              <BaseButton
                type="text"
                size="small"
                icon={<CrownOutlined className="dashboard-crown-icon" />}
                onClick={handleRouteChange}
              />
            </BaseTooltip>
          )}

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
      </Flex>
        {(repo) &&<DashboardTabs repoDetails = {repo}/>}
    </>
  );
};
