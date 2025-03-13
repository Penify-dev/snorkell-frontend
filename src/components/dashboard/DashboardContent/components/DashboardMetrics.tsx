import React from 'react';
import { Row, Col, Card, Progress, Tooltip, Typography } from 'antd';
import {
  FileOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  BookOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/analytics.api';
import { UserModel } from '@app/domain/UserModel';

const { Text, Title } = Typography;

const StyledCard = styled(Card)`
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  height: 100%;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
    transition: all 0.3s ease;
  }
  
  .ant-card-body {
    padding: 16px;
  }
`;

const MetricIcon = styled.div`
  font-size: 24px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
`;

const MetricTitle = styled(Title)`
  margin-top: 0 !important;
  margin-bottom: 4px !important;
`;

const MetricDescription = styled(Text)`
  display: block;
  margin-bottom: 12px;
`;

interface DashboardMetricsProps {
  repoDetails: GitAppUsageType;
  user?: UserModel | null;
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({ repoDetails, user }) => {
  // Mock metrics - in a real application these would come from API
  const totalFiles = repoDetails.file_count || 100;
  const documentedFiles = Math.floor(totalFiles * 0.45); 
  const outdatedDocs = Math.floor(totalFiles * 0.12);
  const readmeScore = 78;
  
  const documentationPercentage = Math.round((documentedFiles / totalFiles) * 100);
  const outdatedPercentage = Math.round((outdatedDocs / totalFiles) * 100);
  
  // Get rating color based on percentage
  const getRatingColor = (percent: number) => {
    if (percent >= 70) return '#52c41a';
    if (percent >= 40) return '#faad14';
    return '#f5222d';
  };

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}>
        <StyledCard>
          <MetricIcon style={{ color: '#1890ff' }}>
            <FileOutlined />
          </MetricIcon>
          <MetricTitle level={4}>{documentedFiles}/{totalFiles}</MetricTitle>
          <MetricDescription type="secondary">Documented Files</MetricDescription>
          <Tooltip title={`${documentationPercentage}% of files have documentation`}>
            <Progress 
              percent={documentationPercentage} 
              size="small" 
              strokeColor={getRatingColor(documentationPercentage)}
            />
          </Tooltip>
        </StyledCard>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <StyledCard>
          <MetricIcon style={{ color: '#f5222d' }}>
            <WarningOutlined />
          </MetricIcon>
          <MetricTitle level={4}>{outdatedDocs}</MetricTitle>
          <MetricDescription type="secondary">Outdated Documentation</MetricDescription>
          <Tooltip title="Files with outdated documentation">
            <Progress 
              percent={outdatedPercentage} 
              size="small" 
              strokeColor="#f5222d" 
            />
          </Tooltip>
        </StyledCard>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <StyledCard>
          <MetricIcon style={{ color: '#52c41a' }}>
            <BookOutlined />
          </MetricIcon>
          <MetricTitle level={4}>{readmeScore}/100</MetricTitle>
          <MetricDescription type="secondary">README Quality Score</MetricDescription>
          <Tooltip title="Quality assessment of readme documentation">
            <Progress 
              percent={readmeScore} 
              size="small" 
              strokeColor={getRatingColor(readmeScore)} 
            />
          </Tooltip>
        </StyledCard>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <StyledCard>
          <MetricIcon style={{ color: '#722ed1' }}>
            <ClockCircleOutlined />
          </MetricIcon>
          <MetricTitle level={4}>
            {user?.countRepoGen || 0} 
            <span style={{ fontSize: '16px', marginLeft: '4px' }}>remaining</span>
          </MetricTitle>
          <MetricDescription type="secondary">FullRepo Documentation</MetricDescription>
          <Tooltip title="Number of full repository documentation generations available">
            <Progress 
              percent={user?.countRepoGen ? 100 : 0} 
              size="small" 
              strokeColor="#722ed1" 
            />
          </Tooltip>
        </StyledCard>
      </Col>
    </Row>
  );
};
