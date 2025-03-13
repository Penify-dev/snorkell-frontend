import React from 'react';
import { Card, Typography, Radio, Divider, Empty } from 'antd';
import { PieChart, Pie, ResponsiveContainer, Cell, Tooltip, Legend } from 'recharts';
import styled from 'styled-components';

const { Title } = Typography;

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

interface CodeCoverageChartProps {
  data?: {
    byLanguage: CodeCoverageData[];
    byDirectory: CodeCoverageData[];
  };
  loading?: boolean;
}

const CodeCoverageChart: React.FC<CodeCoverageChartProps> = ({ 
  data = {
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
  }, 
  loading = false 
}) => {
  const [viewMode, setViewMode] = React.useState<'language' | 'directory'>('language');

  const chartData = viewMode === 'language' ? data.byLanguage : data.byDirectory;
  
  const handleViewModeChange = (e: any) => {
    setViewMode(e.target.value);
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
          <StyledRadioGroup value={viewMode} onChange={handleViewModeChange} buttonStyle="solid">
            <Radio.Button value="language">By Language</Radio.Button>
            <Radio.Button value="directory">By Directory</Radio.Button>
          </StyledRadioGroup>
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
              <Tooltip 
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
    </StyledCard>
  );
};

export default CodeCoverageChart;
