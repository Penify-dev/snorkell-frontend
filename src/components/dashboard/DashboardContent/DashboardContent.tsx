import { GitAppUsageType, PlanType, getGitApp } from '@app/api/analytics.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { DashboardTerminal } from '../DashboardTerminal/DashboardTerminal';

// A container to give a subtle, premium background and some padding.
const PremiumContainer = styled.div`
  background: linear-gradient(to bottom, #f7f7f7, #eeeeee);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
`;

export const DashboardContent: React.FC = () => {
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();

  const [premiumType] = useState<boolean>(params.has('premium'));
  const [repo, setRepo] = useState<GitAppUsageType>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getGitApp(orgName || '', repoName || '', 'GITHUB')
      .then((resp) => {
        setRepo(resp);
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [orgName, repoName]);

  if (isLoading) {
    return (
      <Flex align="center" justify="center" style={{ margin: '28px 0' }}>
        <BaseSpin size="large" />
      </Flex>
    );
  }

  return (
    <PremiumContainer>
      {/* The Dashboard content without header and links */}
      {repo && <DashboardTerminal repoDetails={repo}/>}
    </PremiumContainer>
  );
};
