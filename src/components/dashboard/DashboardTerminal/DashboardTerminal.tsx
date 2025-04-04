import React, { useState, useRef } from 'react';
import { Row, Col, Typography, Space, Divider, Button } from 'antd';
import styled from 'styled-components';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GitAppUsageType } from '@app/api/git.api';
import { useAppSelector } from '@app/hooks/reduxHooks';
import DocumentationTools from './DocumentationTools';
import RepoMetricsCards from '../DashboardHeader/RepoMetricsCards';
import { ScanOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import DocumentationInsights from './DocumentationInsights';

const { Title } = Typography;

const PageHeader = styled.div`
  margin-bottom: 24px;
`;

const SectionTitle = styled(Title)`
  margin-bottom: 16px !important;
`;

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
  const { t } = useTranslation();
  let hasAnalysisReport = false;
  if (repoDetails?.gitAppMetaData?.analysisReport) {
    hasAnalysisReport = true;
  }
  console.log('repoDetails', repoDetails);
  console.log('hasAnalusisReport', hasAnalysisReport);
  const [hasRunAnalysis, setHasRunAnalysis] = useState(hasAnalysisReport);
  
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
    setHasRunAnalysis(true);
  };

  if (!user) return null;

  // Get language data from repoDetails if available
  const languageData = repoDetails?.gitAppMetaData?.analysisReport?.programmingLanguages || {};

  return (
    <TerminalContainer>
      <DashboardContainer>
        {!hasRunAnalysis && (
          <AnalysisPrompt>
            <Typography.Text className="title">
              Repository Documentation Analysis
            </Typography.Text>
            <div className="description">
              Run an analysis to see detailed documentation metrics for your repository
            </div>
            <Button 
              type="primary" 
              icon={<ScanOutlined />}
              onClick={runFullAnalysis}
            >
              Run Full Documentation Analysis
            </Button>
          </AnalysisPrompt>
        )}
      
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
