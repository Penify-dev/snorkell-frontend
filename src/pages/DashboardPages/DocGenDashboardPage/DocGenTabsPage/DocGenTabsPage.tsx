import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardTabs } from '@app/components/dashboard/DashboardTabs/DashboardTabs';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Title from 'antd/es/typography/Title';
import { GithubOutlined, CrownOutlined } from '@ant-design/icons';
import styled, { useTheme } from 'styled-components';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';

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

const StyledIconLink = styled.a`
  display: flex;
  align-items: center;
  font-size: 32px;
  color: #1890ff;
  transition: color 0.3s;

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

  const handleRouteChange = () => {
    navigate(`/profile/payments?accept_payment=${orgName}/${repoName}`);
  };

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
            <StyledIconLink
              href={`https://github.com/${orgName}/${repoName}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubOutlined />
            </StyledIconLink>
          </IconContainer>
        </StyledHeader>
        <DashboardTabs />
      </DashboardWrapper>
    </>
  );
};

export default DocGenTabsPage;
