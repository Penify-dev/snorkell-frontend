import React, { useMemo, useRef } from 'react';
import { Divider, Button, Typography } from 'antd';
import styled from 'styled-components';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GitAppUsageType } from '@app/api/git.api';
import { useAppSelector } from '@app/hooks/reduxHooks';
import DocumentationTools from './DocumentationTools';
import RepoMetricsCards from '../DashboardHeader/RepoMetricsCards';
import { ScanOutlined } from '@ant-design/icons';
import DocumentationInsights from './DocumentationInsights';

const DashboardContainer = styled.div`
  margin-bottom: 40px;
`;

const StyledDivider = styled(Divider)`
  margin: 32px 0;
`;

const TerminalContainer = styled.div`
  /* Add any additional styling here */
`;

const AnalysisPrompt = styled.div`
  text-align: center;
  padding: 24px;
  margin-bottom: 24px;
  background-color: #f9f9ff;
  border-radius: 8px;
  border: 1px dashed #d9d9d9;
  
  .title {
    font-weight: 500;
    margin-bottom: 8px;
  }
  
  .description {
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 16px;
  }
`;

interface DashboardTerminalProps {
  repoDetails: GitAppUsageType;
}

export const DashboardTerminal: React.FC<DashboardTerminalProps> = ({ repoDetails }) => {
  const user = useAppSelector((state) => state.user.user);
  const hasAnalysisReport = useMemo(
    () => !!repoDetails?.gitAppAdvancedMeta?.analysisReport,
    [repoDetails],
  );
  
  // Create a ref to store the runFullAnalysis function from RepoMetricsCards
  const repoMetricsRef = useRef<(() => void) | null>(null);
  
  // Function to receive the runFullDocumentationAnalysis function from RepoMetricsCards
  const setRunFullAnalysisFunction = (func: () => void) => {
    repoMetricsRef.current = func;
  };

  // Function to trigger the overall analysis
  const runFullAnalysis = () => {
    if (repoMetricsRef.current) {
      repoMetricsRef.current(); // This will call runFullDocumentationAnalysis in RepoMetricsCards
    }
  };

  if (!user) return null;

  return (
    <TerminalContainer>
      <DashboardContainer>
        <AnalysisPrompt>
          <Typography.Text className="title">
            Doc Quality Analysis
          </Typography.Text>
          <div className="description">
            Coverage, outdated docs, README quality, and language breakdown.
          </div>
          <Button
            type="primary"
            size="large"
            block
            icon={<ScanOutlined />}
            onClick={runFullAnalysis}
          >
            {hasAnalysisReport ? 'Re-run Doc Quality Analysis' : 'Analyze Doc Quality of Repository'}
          </Button>
        </AnalysisPrompt>
      
        {/* Repository Metrics Overview */}
        <BaseRow gutter={[0, 24]}>
          <BaseCol span={24}>
            <RepoMetricsCards 
              repoDetails={repoDetails} 
              onRunFullAnalysis={setRunFullAnalysisFunction}
            />
          </BaseCol>
        </BaseRow>
        
        <StyledDivider />
        
        {/* Documentation Tools Section with Documentation Insights */}
        <BaseRow gutter={[24, 24]}>
          <BaseCol xs={24} lg={16}>
            <DocumentationTools repoDetails={repoDetails} />
          </BaseCol>
          <BaseCol xs={24} lg={8}>
            <DocumentationInsights repoDetails={repoDetails} />
          </BaseCol>
        </BaseRow>
      </DashboardContainer>
    </TerminalContainer>
  );
};
