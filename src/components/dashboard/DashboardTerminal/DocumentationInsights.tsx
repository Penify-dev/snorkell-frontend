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
  const calculateHealthScore = (): number => {
    if (!hasData || !basicFuncDocAnalysis) return 0;
    
    const docCoverage = basicFuncDocAnalysis.totalFunctions > 0 
      ? (basicFuncDocAnalysis.totalDocumented / basicFuncDocAnalysis.totalFunctions) * 100 
      : 0;
    
    const outdatedFactor = advancedFuncDocAnalysis?.outdatedDocCount && basicFuncDocAnalysis.totalDocumented > 0
      ? 1 - (advancedFuncDocAnalysis.outdatedDocCount / basicFuncDocAnalysis.totalDocumented) * 0.5
      : 1;
    
    const readmeFactor = readmeAnalysis?.calculatedQualityScore
      ? readmeAnalysis.calculatedQualityScore / 100
      : 0.5;
    
    // Weight: 50% doc coverage, 30% outdated docs, 20% readme quality
    const health = (docCoverage * 0.5 * outdatedFactor) + (readmeFactor * 20);
    return Math.min(Math.max(health, 0), 100);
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
          title: `${undocumentedCount} functions need documentation`,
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
        title: `${advancedFuncDocAnalysis.outdatedDocCount} outdated docs need updates`,
        description: 'Documentation doesn\'t match current implementation',
        priority: advancedFuncDocAnalysis.outdatedDocCount > 5 ? 'high' : 'medium'
      });
    }
    
    // Check for urgent docs
    if (advancedFuncDocAnalysis?.urgentDocCount) {
      insights.push({
        icon: <ExclamationCircleOutlined />,
        iconColor: '#f5222d',
        title: `${advancedFuncDocAnalysis.urgentDocCount} functions require urgent docs`,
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
  
  const handleAnalyze = () => {
    setIsLoading(true);
    // In a real implementation, you would call your analysis API here
    setTimeout(() => {
      setIsLoading(false);
      setHasData(true);
    }, 2000);
  };
  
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
          <Button 
            type="primary" 
            icon={<ScanOutlined />} 
            onClick={handleAnalyze}
            style={{ marginTop: 16 }}
          >
            Analyze Documentation Health
          </Button>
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
          
          {basicFuncDocAnalysis && basicFuncDocAnalysis.complexity && (
            <div>
              <Title level={5} style={{ marginBottom: 8 }}>Documentation by Complexity</Title>
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text type="secondary">High Complexity</Text>
                  <Text>{basicFuncDocAnalysis.complexity.high.documented}/{basicFuncDocAnalysis.complexity.high.total}</Text>
                </div>
                <Progress 
                  percent={basicFuncDocAnalysis.complexity.high.total > 0 
                    ? Math.round((basicFuncDocAnalysis.complexity.high.documented / basicFuncDocAnalysis.complexity.high.total) * 100) 
                    : 0} 
                  size="small"
                  strokeColor="#f5222d"
                  showInfo={false}
                />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, marginBottom: 4 }}>
                  <Text type="secondary">Medium Complexity</Text>
                  <Text>{basicFuncDocAnalysis.complexity.medium.documented}/{basicFuncDocAnalysis.complexity.medium.total}</Text>
                </div>
                <Progress 
                  percent={basicFuncDocAnalysis.complexity.medium.total > 0 
                    ? Math.round((basicFuncDocAnalysis.complexity.medium.documented / basicFuncDocAnalysis.complexity.medium.total) * 100) 
                    : 0} 
                  size="small"
                  strokeColor="#faad14"
                  showInfo={false}
                />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, marginBottom: 4 }}>
                  <Text type="secondary">Low Complexity</Text>
                  <Text>{basicFuncDocAnalysis.complexity.low.documented}/{basicFuncDocAnalysis.complexity.low.total}</Text>
                </div>
                <Progress 
                  percent={basicFuncDocAnalysis.complexity.low.total > 0 
                    ? Math.round((basicFuncDocAnalysis.complexity.low.documented / basicFuncDocAnalysis.complexity.low.total) * 100) 
                    : 0} 
                  size="small"
                  strokeColor="#52c41a" 
                  showInfo={false}
                />
              </div>
            </div>
          )}
        </>
      )}
    </InsightsCard>
  );
};

export default DocumentationInsights;
