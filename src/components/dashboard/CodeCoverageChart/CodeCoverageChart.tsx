import React, { useState } from 'react';
import { Card, Typography, Radio, Empty, Button, Space, Tooltip } from 'antd';
import { PieChart, Pie, ResponsiveContainer, Cell, Tooltip as ChartTooltip, Legend } from 'recharts';
import { BarChartOutlined, LoadingOutlined, PlayCircleOutlined, ScanOutlined } from '@ant-design/icons';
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

const StyledEmpty = styled(Empty)`
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const EmptyAnalysisContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  height: 300px;
  text-align: center;
`;

const AnalysisButton = styled(Button)`
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AnalysisMessage = styled(Text)`
  color: rgba(0, 0, 0, 0.45);
  margin-bottom: 16px;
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
  data,
  loading = false 
}) => {
  const [viewMode, setViewMode] = React.useState<'language' | 'directory'>('language');
  const [analysisState, setAnalysisState] = useState<'not_started' | 'in_progress' | 'completed'>('not_started');
  const [terminalVisible, setTerminalVisible] = useState(false);
  const [terminalData, setTerminalData] = useState<string[]>(['Welcome to Code Coverage Analysis']);
  const [progress, setProgress] = useState(0);
  
  // If data is provided, we consider analysis as completed
  const hasAnalysisData = data && (data.byLanguage.length > 0 || data.byDirectory.length > 0);
  
  // Use provided data or empty arrays if analysis not yet completed
  const effectiveData = hasAnalysisData ? data : {
    byLanguage: [],
    byDirectory: []
  };
  
  const chartData = viewMode === 'language' ? effectiveData.byLanguage : effectiveData.byDirectory;
  
  const handleViewModeChange = (e: any) => {
    setViewMode(e.target.value);
  };

  const updateTerminal = (message: string) => {
    setTerminalData(prev => [...prev, message]);
  };
  
  const runAnalysis = () => {
    setAnalysisState('in_progress');
    setTerminalVisible(true);
    setProgress(0);
    
    // Simulate analysis process
    updateTerminal('Starting code coverage analysis...');
    
    // Simulate a multi-step process
    const steps = [
      { message: 'Scanning repository structure...', delay: 1500, progress: 10 },
      { message: 'Analyzing source files...', delay: 2000, progress: 30 },
      { message: 'Identifying documented functions and classes...', delay: 2500, progress: 50 },
      { message: 'Calculating coverage metrics...', delay: 1500, progress: 75 },
      { message: 'Generating coverage reports...', delay: 1500, progress: 90 },
      { message: 'Analysis completed successfully!', delay: 1000, progress: 100 }
    ];
    
    // Execute each step with delay
    let currentDelay = 0;
    steps.forEach(step => {
      currentDelay += step.delay;
      setTimeout(() => {
        updateTerminal(`$ ${step.message}`);
        setProgress(step.progress);
        if (step.progress === 100) {
          setAnalysisState('completed');
          // Here you would typically fetch real data from your backend
          // For this demo, we'll use mock data
          // setData(mockData);
        }
      }, currentDelay);
    });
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
  
  return (
    <StyledCard
      title={
        <React.Fragment>
          <Title level={4} style={{ margin: 0, display: 'inline-block' }}>
            Code Documentation Coverage
          </Title>
          {analysisState === 'completed' && (
            <StyledRadioGroup value={viewMode} onChange={handleViewModeChange} buttonStyle="solid">
              <Radio.Button value="language">By Language</Radio.Button>
              <Radio.Button value="directory">By Directory</Radio.Button>
            </StyledRadioGroup>
          )}
        </React.Fragment>
      }
      loading={loading}
    >
      {analysisState === 'not_started' ? (
        <EmptyAnalysisContainer>
          <BarChartOutlined style={{ fontSize: 48, color: '#bfbfbf', marginBottom: 16 }} />
          <AnalysisMessage>
            No analysis data available. Run an analysis to generate code coverage insights.
          </AnalysisMessage>
          <AnalysisButton type="primary" icon={<ScanOutlined />} onClick={runAnalysis}>
            Run Coverage Analysis
          </AnalysisButton>
        </EmptyAnalysisContainer>
      ) : analysisState === 'in_progress' ? (
        <React.Fragment>
          <EmptyAnalysisContainer style={{ height: terminalVisible ? 'auto' : 300 }}>
            <LoadingOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 16 }} spin />
            <Text strong style={{ marginBottom: 8 }}>
              Analyzing Code Documentation Coverage: {progress}%
            </Text>
            <Text type="secondary">This may take a few moments...</Text>
          </EmptyAnalysisContainer>
          
          {terminalVisible && (
            <TerminalContainer>
              <Terminal name="Analysis Logs" colorMode={ColorMode.Dark} height="250px">
                {terminalData.map((line, index) => (
                  <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
                ))}
              </Terminal>
            </TerminalContainer>
          )}
        </React.Fragment>
      ) : chartData.length > 0 ? (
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
              <ChartTooltip 
                formatter={(value) => [`${value}% Documented`, null]}
                labelFormatter={(name) => `${name}`}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      ) : (
        <StyledEmpty description="No data available" />
      )}
      
      {analysisState === 'completed' && terminalData.length > 1 && (
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Button 
            type="link" 
            onClick={() => setTerminalVisible(!terminalVisible)}
          >
            {terminalVisible ? 'Hide Analysis Logs' : 'Show Analysis Logs'}
          </Button>
        </div>
      )}
    </StyledCard>
  );
};

export default CodeCoverageChart;
