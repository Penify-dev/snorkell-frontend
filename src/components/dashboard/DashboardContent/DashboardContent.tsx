import { GitAppUsageType, getGitApp } from '@app/api/git.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { DashboardTerminal } from '../DashboardTerminal/DashboardTerminal';

// A container with conditional background based on plan type
const PremiumContainer = styled.div<{ $planType: string }>`
  background: ${({ $planType }) => 
    $planType === 'PREMIUM' || $planType === 'PRO' 
      ? '#faecd680'
      : 'linear-gradient(to bottom, #f7f7f7, #eeeeee)'};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: ${({ $planType }) => 
    $planType === 'PREMIUM' || $planType === 'PRO'
      ? '0 8px 24px rgba(184, 160, 92, 0.15)'
      : '0 2px 10px rgba(0, 0, 0, 0.08)'};
  margin-top: 20px;
  position: relative;
  overflow: hidden;
  
  ${({ $planType }) => 
    $planType === 'PREMIUM' || $planType === 'PRO' 
      ? `
        border: 1px solid rgba(212, 175, 55, 0.1);
        
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
        }
        
        &::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at top right, rgba(212, 175, 55, 0.05), transparent 40%),
            radial-gradient(circle at bottom left, rgba(184, 134, 11, 0.05), transparent 40%);
          pointer-events: none;
        }
      `
      : ''}
`;

export const DashboardContent: React.FC = () => {
  const { vendor, repoName, orgName } = useParams();
  const [repo, setRepo] = useState<GitAppUsageType>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getGitApp(orgName || '', repoName || '', vendor)
      .then((resp) => {
        setRepo(resp);
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [orgName, repoName, vendor]);

  if (isLoading) {
    return (
      <Flex align="center" justify="center" style={{ margin: '28px 0' }}>
        <BaseSpin size="large" />
      </Flex>
    );
  }

  return (
    <PremiumContainer $planType={repo?.planType || 'FREE'}>
      {repo && <DashboardTerminal repoDetails={repo}/>}
    </PremiumContainer>
  );
};
