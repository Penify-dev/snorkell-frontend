import React, { useState } from 'react';
import { Row, Col, Typography, Space, Divider, Button } from 'antd';
import styled from 'styled-components';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GitAppUsageType } from '@app/api/git.api';
import { useAppSelector } from '@app/hooks/reduxHooks';
import DocumentationTools from './DocumentationTools';
import RepoMetricsCards from '../DashboardHeader/RepoMetricsCards';
import CodeCoverageChart from '../CodeCoverageChart/CodeCoverageChart';
import ReadmeAnalysisCard from './ReadmeAnalysisCard';
import { ScanOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import LanguageDistribution from './LanguageDistribution';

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
  const [hasRunAnalysis, setHasRunAnalysis] = useState(false);
  
  if (!user) return null;
  
  // Mock data - in a real implementation this would come from your API
  const documentationStats = {
    totalFiles: repoDetails.file_count || 100,
    documentedFiles: Math.floor((repoDetails.file_count || 100) * 0.45),
    outdatedDocs: Math.floor((repoDetails.file_count || 100) * 0.12),
    readmeScore: 78,
    codeCoverage: 45
  };

  // Function to trigger the overall analysis
  const runFullAnalysis = () => {
    setHasRunAnalysis(true);
  };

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
            />
          </BaseCol>
        </BaseRow>
        
        <StyledDivider />
        
        {/* Documentation Tools Section with Language Distribution */}
        <BaseRow gutter={[24, 24]}>
          <BaseCol xs={24} lg={18}>
            <DocumentationTools repoDetails={repoDetails} />
          </BaseCol>
          <BaseCol xs={24} lg={6}>
            <LanguageDistribution languageData={languageData} repoDetails={repoDetails} />
          </BaseCol>
        </BaseRow>
      </DashboardContainer>
    </TerminalContainer>
  );
};
