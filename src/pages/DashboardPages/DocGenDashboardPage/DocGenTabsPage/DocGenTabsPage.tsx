import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardTabs } from '@app/components/dashboard/DashboardTabs/DashboardTabs';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Title from 'antd/es/typography/Title';
import { GithubOutlined, CrownOutlined, LinkOutlined } from '@ant-design/icons';
import styled, { useTheme } from 'styled-components';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { GitAppUsageType, getGitApp } from '@app/api/analytics.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';

const StyledHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const StyledTitle = styled(Title)`
  color: #1890ff; // Primary color from Ant Design
  font-weight: bold;

  a {
    color: inherit;
    &:hover {
      color: #40a9ff; // Hover color
    }
  }
`;

const StyledIconLink = styled.a<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  font-size: 32px;
  color: #1890ff;
  transition: color 0.3s;

  ${({ disabled }) =>
    disabled &&
    `
    pointer-events: none;
    color: #d9d9d9; // Disabled color
  `}

  &:hover {
    color: #40a9ff;
  }
`;

const IconButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-size: 32px;
  color: #ffa500; // Yellow color for the crown icon
  transition: color 0.3s;

  &:hover {
    color: #ffa500; // Darker yellow on hover
  }
`;
const IconContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px; // Space between icons
`;

const DocGenTabsPage: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const navigate = useNavigate();
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();
  const premium_type = params.has('premium');
  const [repo, setRepo] = useState<GitAppUsageType>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getGitApp(orgName || '', repoName || '', 'GITHUB')
      .then((resp) => {
        setRepo(resp);
        console.log(resp);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, [orgName]);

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
      <PageTitle>{t('dashboard.title')}</PageTitle>
      <DashboardWrapper>
        <StyledHeader>
          <StyledTitle level={2}>
            {orgName}/{repoName}
          </StyledTitle>
          <IconContainer>
            {!premium_type && (
              <BaseTooltip placement="topRight" title={t('dashboard.premiumBtnInfo')} color={theme.primary6}>
                <IconButton onClick={handleRouteChange}>
                  <CrownOutlined />
                </IconButton>
              </BaseTooltip>
            )}
            <BaseTooltip placement="topRight" title={repo?.netlify?.site_url ? t('dashboard.archUrl') : t('dashboard.archUrlUnavailable')} color={theme.primary6}>
              <StyledIconLink
                href={repo?.netlify?.site_url || '#'}
                target={repo?.netlify?.site_url ? '_blank' : '_self'}
                rel={repo?.netlify?.site_url ? 'noopener noreferrer' : undefined}
                disabled={!repo?.netlify?.site_url}
              >
                <LinkOutlined />
              </StyledIconLink>
            </BaseTooltip>
            <BaseTooltip placement="topRight" title={t('dashboard.gitUrl')} color={theme.primary6}>
              <StyledIconLink
                href={`https://github.com/${orgName}/${repoName}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubOutlined />
              </StyledIconLink>
            </BaseTooltip>
          </IconContainer>
        </StyledHeader>
        <DashboardTabs />
      </DashboardWrapper>
    </>
  );
};

export default DocGenTabsPage;
