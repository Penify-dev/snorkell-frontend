import React, { useState } from 'react';
import { Card, Row, Col, Typography, Progress, Button, Tag, Alert, Space, Statistic, Tooltip } from 'antd';
import {
  ScanOutlined,
  BarChartOutlined,
  BugOutlined,
  SafetyOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';

interface AnalysisCardsProps {
  onRunAnalysis?: (analysisType: string) => void;
}

const { Title, Paragraph, Text } = Typography;

const AnalysisContainer = styled.div`
  margin: 24px 0;
`;

const AnalysisCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
`;

const FeatureBadge = styled(Tag)`
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
`;

const ActionButton = styled(Button)`
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AnalysisPhase = styled.div<{ phase: 'not-started' | 'in-progress' | 'completed' }>`
  padding: 20px;
  border-radius: 8px;
  background: ${props => {
    switch (props.phase) {
      case 'not-started': return '#fafafa';
      case 'in-progress': return '#fff7e6';
      case 'completed': return '#f6ffed';
      default: return '#fafafa';
    }
  }};
  border: 1px solid ${props => {
    switch (props.phase) {
      case 'not-started': return '#d9d9d9';
      case 'in-progress': return '#ffd666';
      case 'completed': return '#b7eb8f';
      default: return '#d9d9d9';
    }
  }};
  transition: all 0.3s ease;
`;

const AnalysisCards: React.FC<AnalysisCardsProps> = ({ onRunAnalysis }) => {
  const [analysisStates, setAnalysisStates] = useState({
    codeQuality: 'completed' as 'not-started' | 'in-progress' | 'completed',
    security: 'in-progress' as 'not-started' | 'in-progress' | 'completed',
    performance: 'completed' as 'not-started' | 'in-progress' | 'completed',
    complexity: 'not-started' as 'not-started' | 'in-progress' | 'completed'
  });

  const getPhaseIcon = (phase: 'not-started' | 'in-progress' | 'completed') => {
    switch (phase) {
      case 'completed': return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'in-progress': return <ClockCircleOutlined style={{ color: '#faad14' }} spin />;
      default: return <InfoCircleOutlined style={{ color: '#d9d9d9' }} />;
    }
  };

  const analysisData = {
    codeQuality: {
      title: 'Code Quality Analysis',
      description: 'Analyze code maintainability, readability, and best practices',
      icon: <BarChartOutlined />,
      metrics: { score: 87, issues: 12, complexity: 'Medium' },
      color: '#1890ff'
    },
    security: {
      title: 'Security Vulnerability Scan',
      description: 'Detect security vulnerabilities and potential threats',
      icon: <SafetyOutlined />,
      metrics: { score: 76, critical: 1, high: 2, medium: 4 },
      color: '#f5222d'
    },
    performance: {
      title: 'Performance Analysis',
      description: 'Identify performance bottlenecks and optimization opportunities',
      icon: <BugOutlined />,
      metrics: { score: 92, warnings: 3, optimizations: 5 },
      color: '#52c41a'
    },
    complexity: {
      title: 'Code Complexity Assessment',
      description: 'Measure cyclomatic complexity and code maintainability',
      icon: <ScanOutlined />,
      metrics: { avgComplexity: 4.2, highComplex: 8, functions: 156 },
      color: '#722ed1'
    }
  };

  const renderMetrics = (key: string, analysis: { metrics: Record<string, string | number>; color: string }) => {
    if (analysisStates[key as keyof typeof analysisStates] !== 'completed') {
      return null;
    }

    return (
      <Row gutter={16} style={{ marginTop: 12 }}>
        {key === 'codeQuality' && (
          <>
            <Col span={8}>
              <Statistic
                title="Score"
                value={analysis.metrics.score}
                suffix="/100"
                valueStyle={{ fontSize: '16px', color: analysis.color }}
              />
            </Col>
            <Col span={8}>
              <Statistic
                title="Issues"
                value={analysis.metrics.issues}
                valueStyle={{ fontSize: '16px', color: '#faad14' }}
              />
            </Col>
            <Col span={8}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Complexity: {analysis.metrics.complexity}
              </Text>
            </Col>
          </>
        )}
        {key === 'security' && (
          <>
            <Col span={6}>
              <Text strong style={{ color: analysis.color }}>
                {analysis.metrics.critical} Critical
              </Text>
            </Col>
            <Col span={6}>
              <Text style={{ color: '#fa8c16' }}>
                {analysis.metrics.high} High
              </Text>
            </Col>
            <Col span={6}>
              <Text style={{ color: '#faad14' }}>
                {analysis.metrics.medium} Medium
              </Text>
            </Col>
            <Col span={6}>
              <Text strong style={{ fontSize: '14px' }}>
                {analysis.metrics.score}% Score
              </Text>
            </Col>
          </>
        )}
        {key === 'performance' && (
          <>
            <Col span={8}>
              <Statistic
                title="Score"
                value={analysis.metrics.score}
                suffix="/100"
                valueStyle={{ fontSize: '16px', color: analysis.color }}
              />
            </Col>
            <Col span={8}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {analysis.metrics.warnings} Warnings
              </Text>
            </Col>
            <Col span={8}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {analysis.metrics.optimizations} Optimizations
              </Text>
            </Col>
          </>
        )}
        {key === 'complexity' && (
          <>
            <Col span={8}>
              <Statistic
                title="Avg Complexity"
                value={analysis.metrics.avgComplexity}
                precision={1}
                valueStyle={{ fontSize: '16px', color: analysis.color }}
              />
            </Col>
            <Col span={8}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {analysis.metrics.highComplex} High Complex
              </Text>
            </Col>
            <Col span={8}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {analysis.metrics.functions} Functions
              </Text>
            </Col>
          </>
        )}
      </Row>
    );
  };

  const handleRunAnalysis = (analysisType: string) => {
    setAnalysisStates(prev => ({
      ...prev,
      [analysisType]: 'in-progress'
    }));
    
    // Simulate analysis completion after 3 seconds
    setTimeout(() => {
      setAnalysisStates(prev => ({
        ...prev,
        [analysisType]: 'completed'
      }));
    }, 3000);

    onRunAnalysis?.(analysisType);
  };

  return (
    <AnalysisContainer>
      <AnalysisCard
        title={
          <Space align="center">
            <Title level={4} style={{ margin: 0, fontSize: '18px' }}>
              Repository Analysis Suite
            </Title>
            <FeatureBadge color="blue">FREE</FeatureBadge>
          </Space>
        }
        extra={
          <Tooltip title="Run comprehensive analysis">
            <Button type="primary" icon={<ScanOutlined />} size="small">
              Run All Analyses
            </Button>
          </Tooltip>
        }
      >
        <Paragraph style={{ marginBottom: 24, color: 'rgba(0, 0, 0, 0.65)' }}>
          Get deep insights into your repository&apos;s code quality, security, and performance. 
          Our analysis engine provides actionable recommendations to improve your codebase.
        </Paragraph>

        <Row gutter={[24, 24]}>
          {Object.entries(analysisData).map(([key, analysis]) => (
            <Col xs={24} md={12} key={key}>
              <AnalysisPhase phase={analysisStates[key as keyof typeof analysisStates]}>
                <Space align="start" style={{ width: '100%' }}>
                  <div style={{ color: analysis.color, fontSize: '20px', marginTop: '4px' }}>
                    {analysis.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <Space align="center" style={{ marginBottom: 8 }}>
                      <Text strong style={{ fontSize: '15px' }}>{analysis.title}</Text>
                      {getPhaseIcon(analysisStates[key as keyof typeof analysisStates])}
                    </Space>
                    <Paragraph style={{ margin: 0, fontSize: '13px', color: 'rgba(0, 0, 0, 0.65)' }}>
                      {analysis.description}
                    </Paragraph>
                    
                    {renderMetrics(key, analysis)}
                    
                    {analysisStates[key as keyof typeof analysisStates] === 'not-started' && (
                      <ActionButton
                        type="default"
                        size="small"
                        icon={<ScanOutlined />}
                        onClick={() => handleRunAnalysis(key)}
                      >
                        Run Analysis
                      </ActionButton>
                    )}
                    
                    {analysisStates[key as keyof typeof analysisStates] === 'in-progress' && (
                      <Progress
                        percent={Math.floor(Math.random() * 100)}
                        size="small"
                        status="active"
                        style={{ marginTop: 12 }}
                      />
                    )}
                  </div>
                </Space>
              </AnalysisPhase>
            </Col>
          ))}
        </Row>

        <Alert
          style={{ marginTop: 24 }}
          type="info"
          showIcon
          message={
            <Space direction="vertical" size={4}>
              <Text strong>Analysis Benefits</Text>
              <Text style={{ fontSize: '13px' }}>
                💡 Tip: Fix high-priority security issues first, then focus on code quality improvements.
              </Text>
            </Space>
          }
        />
      </AnalysisCard>
    </AnalysisContainer>
  );
};

export default AnalysisCards;