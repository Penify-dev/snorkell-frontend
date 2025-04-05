import React, { useState, useEffect } from 'react';
import { Card, Typography, Button, Spin, List, Tag, Empty, Tooltip, Progress } from 'antd';
import { 
  FileTextOutlined, 
  WarningOutlined, 
  ScanOutlined,
  LoadingOutlined, 
  ClockCircleOutlined, 
  ExclamationCircleOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/git.api';
import { c } from 'node_modules/vite/dist/node/types.d-aGj9QkWt';

const { Text, Title } = Typography;

const InsightsCard = styled(Card)`
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: none;
  overflow: hidden;
  
  .ant-card-head {
    background-color: #fafafa;
    border-bottom: 1px solid #f0f0f0;
    padding: 12px 24px;
  }
`;

const NoDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
`;

const PriorityTag = styled(Tag)<{ priority: 'high' | 'medium' | 'low' }>`
  margin-right: 0;
  font-weight: 500;
  ${props => {
    if (props.priority === 'high') return 'background-color: #fff2f0; color: #cf1322; border-color: #ffccc7;';
    if (props.priority === 'medium') return 'background-color: #fffbe6; color: #d48806; border-color: #ffe58f;';
    return 'background-color: #f6ffed; color: #52c41a; border-color: #b7eb8f;';
  }}
`;

const InsightItem = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const InsightIcon = styled.div<{ color: string }>`
  color: ${props => props.color};
  font-size: 16px;
  margin-right: 12px;
  margin-top: 2px;
`;

const InsightContent = styled.div`
  flex: 1;
`;

const HealthSection = styled.div`
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
`;

const HealthValue = styled(Progress)`
  margin-top: 8px;
`;

const ActionNeededSection = styled.div`
  margin-bottom: 16px;
`;

interface DocumentationInsightsProps {
  repoDetails: GitAppUsageType;
}

const DocumentationInsights: React.FC<DocumentationInsightsProps> = ({ repoDetails }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasData, setHasData] = useState(false);
  
  // Extract data from repoDetails if available
  const analysisReport = repoDetails?.gitAppMetaData?.analysisReport;
  const basicFuncDocAnalysis = analysisReport?.basicFuncDocAnalysis;
  const advancedFuncDocAnalysis = analysisReport?.advancedFuncDocAnalysis;
  const readmeAnalysis = analysisReport?.readmeAnalysis;
  
  useEffect(() => {
    // Check if we have any analysis data
    if (basicFuncDocAnalysis || advancedFuncDocAnalysis || readmeAnalysis) {
      setHasData(true);
    }
  }, [basicFuncDocAnalysis, advancedFuncDocAnalysis, readmeAnalysis]);
  
  // Calculate documentation health score
  /**
   * Calculates the health score of a TypeScript project based on documentation coverage, outdated documentation penalty,
   * and README quality.
   *
   * @returns {number} The calculated health score ranging from 0 to 100.
   */
  const calculateHealthScore = (): number => {
    if (!hasData || !basicFuncDocAnalysis) return 0;
  
    const { totalFunctions, totalDocumented } = basicFuncDocAnalysis;
    const outdatedCount = advancedFuncDocAnalysis?.outdatedDocCount ?? 0;
    const readmeQualityScore = readmeAnalysis?.calculatedQualityScore ?? 0;
  
    // 1. Documentation coverage (0-1)
    const docCoverage = totalFunctions > 0 ? totalDocumented / totalFunctions : 0;
  
    // 2. Outdated documentation penalty (0.5 to 1)
    const outdatedPenalty = totalDocumented > 0
      ? 1 - (outdatedCount / totalDocumented) * 0.5
      : 1;
  
    // 3. README score normalized (0 to 1)
    const readmeFactor = Math.min(Math.max(readmeQualityScore / 100, 0), 1);
  
    // Final weighted score
    const health = 
      (docCoverage * outdatedPenalty * 50) + // 50% weight
      (readmeFactor * 20) +                  // 20% weight
      (docCoverage * 30);                   // 30% direct weight for just having coverage

    console.log('Health Score:', health);
    console.log('Documentation Coverage:', docCoverage);
    console.log('Outdated Penalty:', outdatedPenalty);
    console.log('README Quality Score:', readmeQualityScore);
    console.log('Readme Factor:', readmeFactor);
    console.log('Total Functions:', totalFunctions);
    console.log('Total Documented:', totalDocumented);
    console.log('Outdated Count:', outdatedCount);
    console.log('Health:', health);
  
    return Math.round(Math.min(Math.max(health, 0), 100));
  };
  
  
  const healthScore = calculateHealthScore();
  
  // Determine health status
  const getHealthStatus = () => {
    if (healthScore >= 70) return { text: 'Good', color: '#52c41a' };
    if (healthScore >= 40) return { text: 'Needs Improvement', color: '#faad14' };
    return { text: 'Poor', color: '#f5222d' };
  };
  
  const healthStatus = getHealthStatus();
  
  // Generate action insights based on available data
  const generateInsights = () => {
    if (!hasData) return [];
    
    const insights = [];
    
    // Check for undocumented functions
    if (basicFuncDocAnalysis && basicFuncDocAnalysis.totalFunctions > 0) {
      const undocumentedCount = basicFuncDocAnalysis.totalFunctions - basicFuncDocAnalysis.totalDocumented;
      if (undocumentedCount > 0) {
        insights.push({
          icon: <FileTextOutlined />,
          iconColor: '#1890ff',
          title: `${undocumentedCount} Functions need Documentation`,
          description: `${Math.round((undocumentedCount / basicFuncDocAnalysis.totalFunctions) * 100)}% of your codebase lacks documentation`,
          priority: undocumentedCount > basicFuncDocAnalysis.totalFunctions * 0.3 ? 'high' : 'medium'
        });
      }
    }
    
    // Check for outdated docs
    if (advancedFuncDocAnalysis?.outdatedDocCount) {
      insights.push({
        icon: <ClockCircleOutlined />,
        iconColor: '#fa8c16',
        title: `${advancedFuncDocAnalysis.outdatedDocCount} Outdated docs need updates`,
        description: 'Documentation doesn\'t match current implementation',
        priority: advancedFuncDocAnalysis.outdatedDocCount > 5 ? 'high' : 'medium'
      });
    }
    
    // Check for urgent docs
    if (advancedFuncDocAnalysis?.urgentDocCount) {
      insights.push({
        icon: <ExclamationCircleOutlined />,
        iconColor: '#f5222d',
        title: `${advancedFuncDocAnalysis.urgentDocCount} Functions require urgent docs`,
        description: 'Complex or critical functions with missing documentation',
        priority: 'high'
      });
    }
    
    // Check readme quality
    if (readmeAnalysis?.calculatedQualityScore !== undefined) {
      if (readmeAnalysis.calculatedQualityScore < 50) {
        insights.push({
          icon: <WarningOutlined />,
          iconColor: '#faad14',
          title: 'README needs improvement',
          description: `Current quality score: ${readmeAnalysis.calculatedQualityScore.toFixed(1)}%`,
          priority: readmeAnalysis.calculatedQualityScore < 30 ? 'high' : 'medium'
        });
      } else if (readmeAnalysis.calculatedQualityScore >= 80) {
        insights.push({
          icon: <CheckCircleOutlined />,
          iconColor: '#52c41a',
          title: 'README quality is excellent',
          description: `Quality score: ${readmeAnalysis.calculatedQualityScore.toFixed(1)}%`,
          priority: 'low'
        });
      }
    }
    
    return insights;
  };
  
  const insights = generateInsights();
  
  return (
    <InsightsCard
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileTextOutlined style={{ color: '#722ed1' }} />
          <span>Documentation Insights</span>
        </div>
      }
    >
      {isLoading ? (
        <NoDataContainer>
          <LoadingOutlined style={{ fontSize: 24, marginBottom: 16 }} spin />
          <Text>Analyzing documentation health...</Text>
        </NoDataContainer>
      ) : !hasData ? (
        <NoDataContainer>
          <Empty 
            description="No documentation analysis data" 
            image={Empty.PRESENTED_IMAGE_SIMPLE} 
          />
        </NoDataContainer>
      ) : (
        <>
          <HealthSection>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text>Documentation Health</Text>
              <Tooltip title="Overall health based on coverage, outdated docs, and README quality">
                <Tag color={healthStatus.color}>{healthStatus.text}</Tag>
              </Tooltip>
            </div>
            <HealthValue 
              percent={Math.round(healthScore)} 
              strokeColor={healthStatus.color}
              size="small"
            />
          </HealthSection>
          
          <ActionNeededSection>
            <Title level={5} style={{ marginTop: 0, marginBottom: 16 }}>Action Items</Title>
            {insights.length > 0 ? (
              insights.map((insight, index) => (
                <InsightItem key={index}>
                  <InsightIcon color={insight.iconColor}>
                    {insight.icon}
                  </InsightIcon>
                  <InsightContent>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text strong>{insight.title}</Text>
                      <PriorityTag priority={insight.priority as 'high' | 'medium' | 'low'}>
                        {insight.priority}
                      </PriorityTag>
                    </div>
                    <Text type="secondary">{insight.description}</Text>
                  </InsightContent>
                </InsightItem>
              ))
            ) : (
              <Empty 
                description="No action items found" 
                image={Empty.PRESENTED_IMAGE_SIMPLE} 
              />
            )}
          </ActionNeededSection>
        </>
      )}
    </InsightsCard>
  );
};

export default DocumentationInsights;
