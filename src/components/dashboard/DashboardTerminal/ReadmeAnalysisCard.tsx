import React, { useState } from 'react';
import { Card, Typography, Progress, List, Empty, Button, Tag, Space } from 'antd';
import { BookOutlined, CheckCircleOutlined, CloseCircleOutlined, LoadingOutlined, ScanOutlined } from '@ant-design/icons';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import styled from 'styled-components';

const { Title, Text, Paragraph } = Typography;

interface ReadmeSection {
  title: string;
  present: boolean;
  suggestion?: string;
}

interface ReadmeAnalysisCardProps {
  initialData?: {
    score: number;
    sections: ReadmeSection[];
  };
  repoName?: string;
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

const EmptyAnalysisContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  height: 250px;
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

const ScoreContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 16px;
  gap: 12px;
`;

const SectionItem = styled(List.Item)`
  display: flex;
  align-items: center;
  padding: 8px 0;
`;

const ReadmeAnalysisCard: React.FC<ReadmeAnalysisCardProps> = ({ initialData, repoName = 'repository' }) => {
  const [analysisState, setAnalysisState] = useState<'not_started' | 'in_progress' | 'completed'>(
    initialData ? 'completed' : 'not_started'
  );
  const [terminalVisible, setTerminalVisible] = useState(false);
  const [terminalData, setTerminalData] = useState<string[]>(['Welcome to README Analysis']);
  const [progress, setProgress] = useState(0);
  const [data, setData] = useState(initialData || {
    score: 0,
    sections: []
  });
  
  const mockAnalysisData = {
    score: 3,
    sections: [
      { title: 'Project introduction', present: true },
      { title: 'Installation guide', present: true },
      { title: 'API documentation', present: false, suggestion: 'Add details about your API endpoints and usage examples' },
      { title: 'Usage examples', present: false, suggestion: 'Include code snippets showing how to use your project' },
      { title: 'License information', present: true }
    ]
  };
  
  const updateTerminal = (message: string) => {
    setTerminalData(prev => [...prev, message]);
  };
  
  const runAnalysis = () => {
    setAnalysisState('in_progress');
    setTerminalVisible(true);
    setProgress(0);
    
    // Simulate analysis process
    updateTerminal(`Starting README analysis for ${repoName}...`);
    
    // Simulate a multi-step process
    const steps = [
      { message: 'Fetching README content...', delay: 1500, progress: 20 },
      { message: 'Analyzing sections and structure...', delay: 2000, progress: 40 },
      { message: 'Evaluating completeness...', delay: 1500, progress: 60 },
      { message: 'Checking for best practices...', delay: 1500, progress: 80 },
      { message: 'Generating recommendations...', delay: 1000, progress: 90 },
      { message: 'Analysis completed!', delay: 1000, progress: 100 }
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
          // For this demo, we'll use mock data
          setData(mockAnalysisData);
        }
      }, currentDelay);
    });
  };
  
  const getScoreColor = (score: number) => {
    if (score >= 4) return '#52c41a'; // Green
    if (score >= 2) return '#faad14'; // Orange/Yellow
    return '#f5222d'; // Red
  };
  
  return (
    <StyledCard title={<Title level={4} style={{ margin: 0 }}>README Analysis</Title>}>
      {analysisState === 'not_started' ? (
        <EmptyAnalysisContainer>
          <BookOutlined style={{ fontSize: 48, color: '#bfbfbf', marginBottom: 16 }} />
          <AnalysisMessage>
            No README analysis available. Run an analysis to evaluate your documentation quality.
          </AnalysisMessage>
          <AnalysisButton type="primary" icon={<ScanOutlined />} onClick={runAnalysis}>
            Analyze README
          </AnalysisButton>
        </EmptyAnalysisContainer>
      ) : analysisState === 'in_progress' ? (
        <React.Fragment>
          <EmptyAnalysisContainer style={{ height: terminalVisible ? 'auto' : 250 }}>
            <LoadingOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 16 }} spin />
            <Text strong style={{ marginBottom: 8 }}>
              Analyzing README Quality: {progress}%
            </Text>
            <Text type="secondary">Evaluating documentation completeness...</Text>
          </EmptyAnalysisContainer>
          
          {terminalVisible && (
            <TerminalContainer>
              <Terminal name="Analysis Logs" colorMode={ColorMode.Dark} height="200px">
                {terminalData.map((line, index) => (
                  <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
                ))}
              </Terminal>
            </TerminalContainer>
          )}
        </React.Fragment>
      ) : (
        <React.Fragment>
          <List
            dataSource={data.sections}
            renderItem={(section) => (
              <SectionItem>
                {section.present ? (
                  <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                ) : (
                  <CloseCircleOutlined style={{ color: '#f5222d', marginRight: 8 }} />
                )}
                <span>{section.title}</span>
                {!section.present && section.suggestion && (
                  <Tag color="orange" style={{ marginLeft: 8 }}>
                    Suggestion: {section.suggestion}
                  </Tag>
                )}
              </SectionItem>
            )}
          />
          
          <ScoreContainer>
            <Text type="secondary">Score:</Text>
            <Title level={4} style={{ margin: 0, color: getScoreColor(data.score) }}>
              {data.score}/{data.sections.length}
            </Title>
            <Progress 
              percent={(data.score / data.sections.length) * 100} 
              size="small" 
              strokeColor={getScoreColor(data.score)} 
              style={{ flex: 1, marginLeft: 8 }}
            />
          </ScoreContainer>
          
          {terminalData.length > 1 && (
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <Button 
                type="link" 
                onClick={() => setTerminalVisible(!terminalVisible)}
              >
                {terminalVisible ? 'Hide Analysis Logs' : 'Show Analysis Logs'}
              </Button>
            </div>
          )}
        </React.Fragment>
      )}
    </StyledCard>
  );
};

export default ReadmeAnalysisCard;
