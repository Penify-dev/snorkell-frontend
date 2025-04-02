import React from 'react';
import { Card, Typography, Button, Spin } from 'antd';
import { CodeOutlined, ScanOutlined, LoadingOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/git.api';

const { Text, Title } = Typography;

// Language colors mapping (same as in RepoMetricsCards)
export const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#2b7489',
  Python: '#3572A5',
  Java: '#b07219',
  'C#': '#178600',
  PHP: '#4F5D95',
  Go: '#00ADD8',
  Ruby: '#701516',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Swift: '#ffac45',
  Kotlin: '#F18E33',
  Rust: '#dea584',
  Dart: '#00B4AB',
  default: '#8e8e8e'
};

// Styled components
const LanguageCard = styled(Card)`
  height: 100%;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
  
  .ant-card-head {
    border-bottom: none;
    padding: 12px 16px;
  }
  
  .ant-card-body {
    padding: 16px;
  }
`;

const LanguageBar = styled.div`
  display: flex;
  width: 100%;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 16px;
  background-color: #f0f0f0;
`;

const LanguageSegment = styled.div<{ color: string; width: string }>`
  height: 100%;
  background-color: ${props => props.color};
  width: ${props => props.width};
`;

const LanguageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LanguageItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LanguageDot = styled.div<{ color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;

const NoDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
`;

interface LanguageDistributionProps {
  languageData: Record<string, number>;
  repoDetails: GitAppUsageType;
}

const LanguageDistribution: React.FC<LanguageDistributionProps> = ({ languageData, repoDetails }) => {
  const hasLanguageData = Object.keys(languageData).length > 0;
  const [isLoading, setIsLoading] = React.useState(false);
  
  // Function to get color for language
  const getLanguageColor = (language: string): string => {
    return languageColors[language] || languageColors.default;
  };
  
  // Mock function to analyze languages
  const handleAnalyzeLanguages = () => {
    setIsLoading(true);
    // In a real app, you'd call an API here
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };
  
  return (
    <LanguageCard 
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CodeOutlined style={{ color: '#722ed1' }} />
          <span>Language Distribution</span>
        </div>
      }
    >
      {isLoading ? (
        <NoDataContainer>
          <LoadingOutlined style={{ fontSize: 24, marginBottom: 16 }} spin />
          <Text>Analyzing repository languages...</Text>
        </NoDataContainer>
      ) : !hasLanguageData ? (
        <NoDataContainer>
          <Text type="secondary" style={{ marginBottom: 16 }}>
            Language distribution not analyzed yet
          </Text>
          <Button 
            type="primary" 
            icon={<ScanOutlined />} 
            onClick={handleAnalyzeLanguages}
          >
            Analyze Languages
          </Button>
        </NoDataContainer>
      ) : (
        <>
          <LanguageBar>
            {Object.entries(languageData)
              .sort(([, a], [, b]) => b - a)
              .map(([language, percentage]) => (
                <LanguageSegment 
                  key={language} 
                  color={getLanguageColor(language)} 
                  width={`${percentage}%`}
                />
              ))
            }
          </LanguageBar>
          
          <LanguageList>
            {Object.entries(languageData)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 6) // Show more languages than in the card
              .map(([language, percentage]) => (
                <LanguageItem key={language}>
                  <LanguageDot color={getLanguageColor(language)} />
                  <Text style={{ flex: 1 }}>{language}</Text>
                  <Text strong>{percentage.toFixed(1)}%</Text>
                </LanguageItem>
              ))
            }
            {Object.keys(languageData).length > 6 && (
              <LanguageItem>
                <Text type="secondary" style={{ marginLeft: 18 }}>
                  +{Object.keys(languageData).length - 6} more languages
                </Text>
              </LanguageItem>
            )}
          </LanguageList>
          
          <div style={{ marginTop: 16 }}>
            <Text type="secondary">
              Primary language: <Text strong>{
                Object.entries(languageData)
                  .sort(([, a], [, b]) => b - a)[0][0]
              }</Text>
            </Text>
          </div>
        </>
      )}
    </LanguageCard>
  );
};

export default LanguageDistribution;
