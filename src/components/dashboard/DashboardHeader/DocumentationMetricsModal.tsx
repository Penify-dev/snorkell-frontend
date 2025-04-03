import React from 'react';
import { Modal, Typography, Row, Col, Card, Statistic } from 'antd';
import { BasicFunctionDocAnalysis } from '@app/api/git.api';
import ReactECharts from 'echarts-for-react';
import styled from 'styled-components';
import { CheckCircleOutlined, CloseCircleOutlined, CodeOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

interface DocumentationMetricsModalProps {
  visible: boolean;
  onClose: () => void;
  basicFuncDocAnalysis?: BasicFunctionDocAnalysis;
}

const StyledCard = styled(Card)`
  border-radius: 8px;
  margin-bottom: 16px;
  height: 100%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const ChartTitle = styled(Title)`
  text-align: center;
`;

const DocumentationMetricsModal: React.FC<DocumentationMetricsModalProps> = ({ 
  visible, 
  onClose, 
  basicFuncDocAnalysis 
}) => {
  if (!basicFuncDocAnalysis) {
    return (
      <Modal
        title="Documentation Metrics"
        open={visible}
        onCancel={onClose}
        footer={null}
        width={800}
      >
        <Paragraph>No documentation analysis data available.</Paragraph>
      </Modal>
    );
  }

  // Overall documentation coverage data
  const coverageData = [
    { type: 'Documented', value: basicFuncDocAnalysis.totalDocumented },
    { type: 'Undocumented', value: basicFuncDocAnalysis.totalFunctions - basicFuncDocAnalysis.totalDocumented }
  ];

  // Complexity data 
  const complexityData = [
    { category: 'High Complexity', type: 'Documented', value: basicFuncDocAnalysis.complexity.high.documented },
    { category: 'High Complexity', type: 'Undocumented', value: basicFuncDocAnalysis.complexity.high.total - basicFuncDocAnalysis.complexity.high.documented },
    { category: 'Medium Complexity', type: 'Documented', value: basicFuncDocAnalysis.complexity.medium.documented },
    { category: 'Medium Complexity', type: 'Undocumented', value: basicFuncDocAnalysis.complexity.medium.total - basicFuncDocAnalysis.complexity.medium.documented },
    { category: 'Low Complexity', type: 'Documented', value: basicFuncDocAnalysis.complexity.low.documented },
    { category: 'Low Complexity', type: 'Undocumented', value: basicFuncDocAnalysis.complexity.low.total - basicFuncDocAnalysis.complexity.low.documented },
  ];

  // Visibility data
  const visibilityData = [
    { category: 'Public', type: 'Documented', value: basicFuncDocAnalysis.visibility.public.documented },
    { category: 'Public', type: 'Undocumented', value: basicFuncDocAnalysis.visibility.public.total - basicFuncDocAnalysis.visibility.public.documented },
    { category: 'Private', type: 'Documented', value: basicFuncDocAnalysis.visibility.private.documented },
    { category: 'Private', type: 'Undocumented', value: basicFuncDocAnalysis.visibility.private.total - basicFuncDocAnalysis.visibility.private.documented },
    { category: 'Protected', type: 'Documented', value: basicFuncDocAnalysis.visibility.protected.documented },
    { category: 'Protected', type: 'Undocumented', value: basicFuncDocAnalysis.visibility.protected.total - basicFuncDocAnalysis.visibility.protected.documented },
  ];

  // Complexity Bar chart config for ECharts
  const complexityChartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['Documented', 'Undocumented'],
      top: 'top'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['High Complexity', 'Medium Complexity', 'Low Complexity']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Documented',
        type: 'bar',
        stack: 'total',
        emphasis: {
          focus: 'series'
        },
        data: [
          basicFuncDocAnalysis.complexity.high.documented,
          basicFuncDocAnalysis.complexity.medium.documented,
          basicFuncDocAnalysis.complexity.low.documented
        ],
        itemStyle: {
          color: '#52c41a'
        },
        label: {
          show: true,
          position: 'inside'
        }
      },
      {
        name: 'Undocumented',
        type: 'bar',
        stack: 'total',
        emphasis: {
          focus: 'series'
        },
        data: [
          basicFuncDocAnalysis.complexity.high.total - basicFuncDocAnalysis.complexity.high.documented,
          basicFuncDocAnalysis.complexity.medium.total - basicFuncDocAnalysis.complexity.medium.documented,
          basicFuncDocAnalysis.complexity.low.total - basicFuncDocAnalysis.complexity.low.documented
        ],
        itemStyle: {
          color: '#ff4d4f'
        },
        label: {
          show: true,
          position: 'inside'
        }
      }
    ]
  };

  // Visibility Bar chart config for ECharts
  const visibilityChartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['Documented', 'Undocumented'],
      top: 'top'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['Public', 'Private', 'Protected']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Documented',
        type: 'bar',
        stack: 'total',
        emphasis: {
          focus: 'series'
        },
        data: [
          basicFuncDocAnalysis.visibility.public.documented,
          basicFuncDocAnalysis.visibility.private.documented,
          basicFuncDocAnalysis.visibility.protected.documented
        ],
        itemStyle: {
          color: '#52c41a'
        },
        label: {
          show: true,
          position: 'inside'
        }
      },
      {
        name: 'Undocumented',
        type: 'bar',
        stack: 'total',
        emphasis: {
          focus: 'series'
        },
        data: [
          basicFuncDocAnalysis.visibility.public.total - basicFuncDocAnalysis.visibility.public.documented,
          basicFuncDocAnalysis.visibility.private.total - basicFuncDocAnalysis.visibility.private.documented,
          basicFuncDocAnalysis.visibility.protected.total - basicFuncDocAnalysis.visibility.protected.documented
        ],
        itemStyle: {
          color: '#ff4d4f'
        },
        label: {
          show: true,
          position: 'inside'
        }
      }
    ]
  };

  // Calculate percentages for the statistics
  const highComplexityPercentage = basicFuncDocAnalysis.complexity.high.total > 0 
    ? Math.round((basicFuncDocAnalysis.complexity.high.documented / basicFuncDocAnalysis.complexity.high.total) * 100)
    : 0;
  
  const criticalFunctionsPercentage = (
    basicFuncDocAnalysis.complexity.high.total + 
    basicFuncDocAnalysis.visibility.public.total
  ) > 0 
    ? Math.round((
        (basicFuncDocAnalysis.complexity.high.documented + basicFuncDocAnalysis.visibility.public.documented) / 
        (basicFuncDocAnalysis.complexity.high.total + basicFuncDocAnalysis.visibility.public.total)
      ) * 100)
    : 0;

  return (
    <Modal
      title="Documentation Metrics Analysis"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Paragraph>
            This analysis shows the documentation coverage across your codebase, breaking down functions by complexity and visibility.
          </Paragraph>
        </Col>

        <Col span={8}>
          <StyledCard>
            <Statistic 
              title="Total Functions"
              value={basicFuncDocAnalysis.totalFunctions}
              prefix={<CodeOutlined />}
            />
          </StyledCard>
        </Col>

        <Col span={8}>
          <StyledCard>
            <Statistic 
              title="Documented Functions"
              value={basicFuncDocAnalysis.totalDocumented}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </StyledCard>
        </Col>

        <Col span={8}>
          <StyledCard>
            <Statistic 
              title="Undocumented Functions"
              value={basicFuncDocAnalysis.totalFunctions - basicFuncDocAnalysis.totalDocumented}
              prefix={<CloseCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </StyledCard>
        </Col>

        <Col span={12}>
          <StyledCard>
            <ChartTitle level={4}>Documentation by Complexity</ChartTitle>
            <ReactECharts option={complexityChartOption} style={{ height: '300px' }} />
            <Paragraph style={{ marginTop: '16px', textAlign: 'center' }}>
              <Text strong>High complexity functions: </Text> 
              <Text>{highComplexityPercentage}% documented</Text>
            </Paragraph>
          </StyledCard>
        </Col>

        <Col span={12}>
          <StyledCard>
            <ChartTitle level={4}>Documentation by Scope</ChartTitle>
            <ReactECharts option={visibilityChartOption} style={{ height: '300px' }} />
            <Paragraph style={{ marginTop: '16px', textAlign: 'center' }}>
              <Text strong>Critical functions: </Text> 
              <Text>{criticalFunctionsPercentage}% documented (high complexity + public)</Text>
            </Paragraph>
          </StyledCard>
        </Col>

        <Col span={24}>
          <Paragraph>
            <Text strong>Recommendations:</Text>
            <ul>
              <li>Focus on documenting high complexity functions first for better maintainability</li>
              <li>Ensure public methods have proper documentation as they form your API</li>
              <li>Consider documenting private methods that have high complexity</li>
            </ul>
          </Paragraph>
        </Col>
      </Row>
    </Modal>
  );
};

export default DocumentationMetricsModal;
