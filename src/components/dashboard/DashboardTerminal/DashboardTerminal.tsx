import React, { useState } from 'react';
import { Row, Col, Typography, Space, Divider, Card } from 'antd';
import styled from 'styled-components';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GitAppUsageType } from '@app/api/analytics.api';
import { useAppSelector } from '@app/hooks/reduxHooks';
import DocumentationTools from './DocumentationTools';
import RepoMetricsCards from '../DashboardHeader/RepoMetricsCards';
import CodeCoverageChart from '../CodeCoverageChart/CodeCoverageChart';
import { useTranslation } from 'react-i18next';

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

interface DashboardTerminalProps {
  repoDetails: GitAppUsageType;
}

export const DashboardTerminal: React.FC<DashboardTerminalProps> = ({ repoDetails }) => {
  const user = useAppSelector((state) => state.user.user);
  const { t } = useTranslation();
  const [analysisComplete, setAnalysisComplete] = useState(false);
  
  // Event handler to update analysis status when CodeCoverageChart completes analysis
  const handleAnalysisComplete = () => {
    setAnalysisComplete(true);
  };
  
  if (!user) return null;
  
  // Mock data - in a real implementation this would come from your API
  const documentationStats = {
    totalFiles: repoDetails.file_count || 100,
    documentedFiles: Math.floor((repoDetails.file_count || 100) * 0.45),
    outdatedDocs: Math.floor((repoDetails.file_count || 100) * 0.12),
    readmeScore: 78,
    codeCoverage: 45
  };

  return (
    <TerminalContainer>
      <DashboardContainer>
        {/* Repository Metrics Overview */}
        <BaseRow gutter={[0, 24]}>
          <BaseCol span={24}>
            <RepoMetricsCards 
              repoDetails={repoDetails}
              documentationStats={documentationStats}
              analysisComplete={analysisComplete}
            />
            <DocumentationTools repoDetails={repoDetails} />
          </BaseCol>
          
          <BaseCol xs={24} lg={8}>
            <Space direction="vertical" style={{ width: '100%' }} size={24}>
              <CodeCoverageChart />
              
              <Card
                title={<Title level={4} style={{ margin: 0 }}>README Analysis</Title>}
                style={{ borderRadius: '10px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}
              >
                <ul style={{ paddingLeft: 20 }}>
                  <li>Has project introduction</li>
                  <li>Includes installation guide</li>
                  <li style={{ color: 'red' }}>Missing API documentation</li>
                  <li style={{ color: 'red' }}>Missing examples</li>
                  <li>Has license information</li>
                </ul>
                <Typography.Paragraph type="secondary" style={{ marginTop: 16 }}>
                  Score: <Typography.Text strong>3/5</Typography.Text>
                </Typography.Paragraph>
              </Card>
            </Space>
          </BaseCol>
        </BaseRow>
      </DashboardContainer>
    </TerminalContainer>
  );
};
