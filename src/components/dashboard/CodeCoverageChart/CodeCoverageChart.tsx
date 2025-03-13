import React, { useState } from 'react';
import { Card, Typography, Radio, Divider, Empty, Button, Tooltip, Space } from 'antd';
import { PieChart, Pie, ResponsiveContainer, Cell, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { PlayCircleOutlined, LoadingOutlined, CheckCircleOutlined } from '@ant-design/icons';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import styled from 'styled-components';

const { Title, Text } = Typography;

interface CodeCoverageData {
  name: string;
  value: number;
  color: string;
}

const StyledCard = styled(Card)`
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  
  .ant-card-head {
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    padding: 0 24px;
  }
  
  .ant-card-head-title {
    padding: 16px 0;
  }
  
  .ant-card-body {
    padding: 24px;
  }
`;

const ChartContainer = styled.div`
  height: 300px;
  width: 100%;
`;

const StyledRadioGroup = styled(Radio.Group)`
  float: right;
`;

const EmptyStateContainer = styled.div`
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

const RunAnalysisButton = styled(Button)`
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AnalysisStatusBadge = styled.div<{ status: 'pending' | 'running' | 'completed' }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 12px;
  margin-left: 12px;
  font-size: 12px;
  background-color: ${props => 
    props.status === 'running' ? '#e6f7ff' :
    props.status === 'completed' ? '#f6ffed' : '#f9f0ff'
  };
  border: 1px solid ${props => 
    props.status === 'running' ? '#91d5ff' :
    props.status === 'completed' ? '#b7eb8f' : '#d3adf7'
  };
  color: ${props => 
    props.status === 'running' ? '#1890ff' :
    props.status === 'completed' ? '#52c41a' : '#722ed1'
  };
`;

const TerminalContainer = styled.div`
  margin-top: 16px;
`;

interface CodeCoverageChartProps {
  data?: {
    byLanguage: CodeCoverageData[];
    byDirectory: CodeCoverageData[];
  };
  loading?: boolean;
}

const CodeCoverageChart: React.FC<CodeCoverageChartProps> = ({ 
  data = {
    byLanguage: [],
    byDirectory: []
  }, 
  loading = false
}) => {
  const [viewMode, setViewMode] = React.useState<'language' | 'directory'>('language');
  const [analysisStatus, setAnalysisStatus] = useState<'pending' | 'running' | 'completed'>('pending');
  const [terminalLines, setTerminalLines] = useState<string[]>(['Ready to analyze code documentation coverage...']);
  const [showTerminal, setShowTerminal] = useState(false);
  
  // Demo data to show after analysis is completed
  const demoData = {
    byLanguage: [
      { name: 'JavaScript', value: 65, color: '#f1e05a' },
      { name: 'TypeScript', value: 80, color: '#2b7489' },
      { name: 'Python', value: 40, color: '#3572A5' },
      { name: 'Go', value: 30, color: '#00ADD8' },
    ],
    byDirectory: [
      { name: 'src/components', value: 75, color: '#1890ff' },
      { name: 'src/utils', value: 85, color: '#52c41a' },
      { name: 'src/api', value: 45, color: '#faad14' },
      { name: 'src/models', value: 60, color: '#722ed1' },
    ]
  };

  // Use demo data if analysis is completed, otherwise empty
  const chartData = analysisStatus === 'completed' 
    ? (viewMode === 'language' ? demoData.byLanguage : demoData.byDirectory)
    : (viewMode === 'language' ? [] : []);
  
  const handleViewModeChange = (e: any) => {
    setViewMode(e.target.value);
  };

  const runAnalysis = () => {
    setAnalysisStatus('running');
    setShowTerminal(true);
    
    // Simulate analysis process with terminal updates
    let step = 0;
    const analysisSteps = [
      'Initializing code documentation analysis...',
      'Scanning repository structure...',
      'Analyzing JavaScript files (25%)...',
      'Analyzing TypeScript files (50%)...',
      'Analyzing Python files (75%)...',
      'Analyzing Go files (85%)...',
      'Generating documentation coverage metrics...',
      'Analysis complete! Generating visualization...'
    ];
    
    const interval = setInterval(() => {
      if (step < analysisSteps.length) {
        setTerminalLines(prev => [...prev, analysisSteps[step]]);
        step++;
      } else {
        clearInterval(interval);
        setAnalysisStatus('completed');
      }
    }, 1000);
  };
  
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
  
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="middle">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const StatusBadgeComponent = () => {
    switch (analysisStatus) {
      case 'running': 
        return (
          <AnalysisStatusBadge status="running">
            <LoadingOutlined style={{ marginRight: 4 }} /> Running
          </AnalysisStatusBadge>
        );
      case 'completed': 
        return (
          <AnalysisStatusBadge status="completed">
            <CheckCircleOutlined style={{ marginRight: 4 }} /> Complete
          </AnalysisStatusBadge>
        );
      default: 
        return (
          <AnalysisStatusBadge status="pending">
            <PlayCircleOutlined style={{ marginRight: 4 }} /> Not Analyzed
          </AnalysisStatusBadge>
        );
    }
  };
  
  return (
    <StyledCard
      title={
        <React.Fragment>
          <Title level={4} style={{ margin: 0, display: 'inline-flex', alignItems: 'center' }}>
            Code Documentation Coverage
            <StatusBadgeComponent />
          </Title>
          {analysisStatus === 'completed' && (
            <StyledRadioGroup value={viewMode} onChange={handleViewModeChange} buttonStyle="solid">
              <Radio.Button value="language">By Language</Radio.Button>
              <Radio.Button value="directory">By Directory</Radio.Button>
            </StyledRadioGroup>
          )}
        </React.Fragment>
      }
      loading={loading}
    >
      {chartData.length > 0 ? (
        <ChartContainer>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip 
                formatter={(value) => [`${value}% Documented`, null]}
                labelFormatter={(name) => `${name}`}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      ) : (
        <EmptyStateContainer>
          {analysisStatus === 'pending' ? (
            <>
              <Empty 
                image={Empty.PRESENTED_IMAGE_SIMPLE} 
                description={
                  <Space direction="vertical" align="center">
                    <Text type="secondary">No documentation analysis has been run yet</Text>
                    <Text type="secondary">Run analysis to see documentation coverage metrics</Text>
                  </Space>
                }
              />
              <Tooltip title="Analyze your repository to generate documentation coverage metrics">
                <RunAnalysisButton 
                  type="primary" 
                  icon={<PlayCircleOutlined />} 
                  onClick={runAnalysis}
                >
                  Run Documentation Analysis
                </RunAnalysisButton>
              </Tooltip>
            </>
          ) : (
            <Space direction="vertical" align="center">
              <LoadingOutlined style={{ fontSize: 36, color: '#1890ff', marginBottom: 16 }} />
              <Text>Analyzing repository documentation...</Text>
            </Space>
          )}
        </EmptyStateContainer>
      )}
      
      {showTerminal && (
        <TerminalContainer>
          <Terminal name="Analysis Logs" colorMode={ColorMode.Dark} height="200px">
            {terminalLines.map((line, i) => (
              <TerminalOutput key={i}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </TerminalContainer>
      )}
    </StyledCard>
  );
};

export default CodeCoverageChart;
