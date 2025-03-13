import React from 'react';
import { Card, Row, Col, Typography, Tooltip, Progress, Button, Space } from 'antd';
import { FileOutlined, CheckCircleOutlined, WarningOutlined, BookOutlined, BranchesOutlined, InfoCircleOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/analytics.api';

const { Title, Text } = Typography;

interface RepoMetricsCardsProps {
  repoDetails: GitAppUsageType;
  documentationStats: {
    totalFiles: number;
    documentedFiles: number;
    outdatedDocs: number;
    readmeScore: number;
    codeCoverage: number;
  };
  analysisComplete?: boolean;
}

const MetricCard = styled(Card)`
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  .ant-card-body {
    padding: 20px;
  }
`;

const IconWrapper = styled.div`
  font-size: 32px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  
  .anticon {
    opacity: 0.8;
  }
`;

const MetricValue = styled(Title)`
  margin: 0 !important;
  line-height: 1.1 !important;
`;

const MetricLabel = styled(Text)`
  color: rgba(0, 0, 0, 0.6);
  font-size: 14px;
  display: block;
  margin-bottom: 8px;
`;

const PlaceholderOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.85);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 16px;
  z-index: 5;
  border-radius: 10px;
`;

const RepoMetricsCards: React.FC<RepoMetricsCardsProps> = ({ 
  repoDetails, 
  documentationStats, 
  analysisComplete = false 
}) => {
  // Default values if stats are not provided
  const {
    totalFiles = 100,
    documentedFiles = 45,
    outdatedDocs = 12,
    readmeScore = 78,
    codeCoverage = 45
  } = documentationStats;
  
  const documentationPercentage = Math.round((documentedFiles / totalFiles) * 100) || 0;
  
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          <IconWrapper style={{ color: '#1890ff' }}>
            <FileOutlined />
          </IconWrapper>
          <MetricValue level={3}>{documentedFiles}/{totalFiles}</MetricValue>
          <MetricLabel>Documented Files</MetricLabel>
          <Tooltip title={`${documentationPercentage}% of files have documentation`}>
            <Progress percent={documentationPercentage} size="small" strokeColor="#1890ff" />
          </Tooltip>
          
          {!analysisComplete && (
            <PlaceholderOverlay>
              <InfoCircleOutlined style={{ fontSize: 24, color: '#1890ff', marginBottom: 8 }} />
              <Text strong>Waiting for Analysis</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>Run documentation analysis to see metrics</Text>
            </PlaceholderOverlay>
          )}
        </MetricCard>
      </Col>
      
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          <IconWrapper style={{ color: '#f5222d' }}>
            <WarningOutlined />
          </IconWrapper>
          <MetricValue level={3}>{outdatedDocs}</MetricValue>
          <MetricLabel>Outdated Documentation</MetricLabel>
          <Tooltip title="Files with outdated documentation">
            <Progress 
              percent={(outdatedDocs / totalFiles) * 100} 
              size="small" 
              strokeColor="#f5222d" 
            />
          </Tooltip>
          
          {!analysisComplete && (
            <PlaceholderOverlay>
              <InfoCircleOutlined style={{ fontSize: 24, color: '#f5222d', marginBottom: 8 }} />
              <Text strong>Waiting for Analysis</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>Run documentation analysis to see metrics</Text>
            </PlaceholderOverlay>
          )}
        </MetricCard>
      </Col>
      
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          <IconWrapper style={{ color: '#52c41a' }}>
            <BookOutlined />
          </IconWrapper>
          <MetricValue level={3}>{readmeScore}/100</MetricValue>
          <MetricLabel>Readme Quality Score</MetricLabel>
          <Tooltip title="Quality assessment of readme documentation">
            <Progress 
              percent={readmeScore} 
              size="small" 
              strokeColor={readmeScore > 70 ? '#52c41a' : readmeScore > 40 ? '#faad14' : '#f5222d'} 
            />
          </Tooltip>
          
          {!analysisComplete && (
            <PlaceholderOverlay>
              <InfoCircleOutlined style={{ fontSize: 24, color: '#52c41a', marginBottom: 8 }} />
              <Text strong>Waiting for Analysis</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>Run documentation analysis to see metrics</Text>
            </PlaceholderOverlay>
          )}
        </MetricCard>
      </Col>