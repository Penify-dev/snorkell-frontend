import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Tooltip, Progress, Button, Space } from 'antd';
import { 
  FileOutlined, 
  WarningOutlined, 
  BookOutlined, 
  BranchesOutlined,
  ScanOutlined,
  BarChartOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/analytics.api';
import { doc } from 'prettier';
import { use } from 'echarts';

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

const NoAnalysisContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  padding: 20px 10px;
`;

const AnalysisPlaceholder = styled(Text)`
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  margin-top: 8px;
  margin-bottom: 10px;
`;

const RepoMetricsCards: React.FC<RepoMetricsCardsProps> = ({ repoDetails, documentationStats }) => {
  const [hasAnalysis, setHasAnalysis] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  // Default values if stats are not provided
  let {
    totalFiles = 100,
    documentedFiles = 45,
    outdatedDocs = 12,
    readmeScore = 78,
    codeCoverage = 45
  } = documentationStats;

  console.log('Repo Details:', repoDetails);
  if(repoDetails && repoDetails.netlify && repoDetails.netlify.analysis_report) {
    totalFiles = repoDetails.netlify.analysis_report["docstrings"]["total_functions"] || 0;
    documentedFiles = repoDetails.netlify.analysis_report["docstrings"]["functions_with_docs"] || 0;
    outdatedDocs = repoDetails.netlify.analysis_report["docstrings"]["outdated_docs"] || 0;
    readmeScore = repoDetails.netlify.analysis_report["readme"]["quality_score"] || 0;
    codeCoverage = repoDetails.netlify.analysis_report["docstrings"]["score"] || 0;

    readmeScore = readmeScore*100 <= 0 ? 0 : readmeScore*100;
    readmeScore = parseInt(readmeScore.toString());


    documentedFiles = documentedFiles || 0;
    
    
  }

  useEffect(() => {
    if(repoDetails && repoDetails.netlify && repoDetails.netlify.analysis_report) {
      setHasAnalysis(true);
    }
  }, []);

  const documentationPercentage = Math.round((documentedFiles / totalFiles) * 100) || 0;
  
  const runAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setHasAnalysis(true);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };
  
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          {!hasAnalysis && !isAnalyzing ? (
            <NoAnalysisContent>
              <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                <FileOutlined />
              </IconWrapper>
              <AnalysisPlaceholder>No documentation analysis data</AnalysisPlaceholder>
              <Button 
                type="primary" 
                size="small"
                icon={<ScanOutlined />} 
                onClick={runAnalysis}
              >
                Analyze Files
              </Button>
            </NoAnalysisContent>
          ) : isAnalyzing ? (
            <NoAnalysisContent>
              <LoadingOutlined style={{ fontSize: 24, color: '#1890ff', marginBottom: 16 }} spin />
              <Text>Analyzing files: {progress}%</Text>
            </NoAnalysisContent>
          ) : (
            <>
              <IconWrapper style={{ color: '#1890ff' }}>
                <FileOutlined />
              </IconWrapper>
              <MetricValue level={3}>{documentedFiles}/{totalFiles}</MetricValue>
              <MetricLabel>Documented Functions</MetricLabel>
              <Tooltip title={`${documentationPercentage}% of files have documentation`}>
                <Progress percent={documentationPercentage} size="small" strokeColor="#1890ff" />
              </Tooltip>
            </>
          )}
        </MetricCard>
      </Col>
      
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          {!hasAnalysis && !isAnalyzing ? (
            <NoAnalysisContent>
              <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                <WarningOutlined />
              </IconWrapper>
              <AnalysisPlaceholder>No outdated docs data</AnalysisPlaceholder>
              <Button 
                type="primary" 
                size="small"
                icon={<ScanOutlined />} 
                onClick={runAnalysis}
              >
                Find Issues
              </Button>
            </NoAnalysisContent>
          ) : isAnalyzing ? (
            <NoAnalysisContent>
              <LoadingOutlined style={{ fontSize: 24, color: '#f5222d', marginBottom: 16 }} spin />
              <Text>Finding outdated docs: {progress}%</Text>
            </NoAnalysisContent>
          ) : (
            <>
              <IconWrapper style={{ color: '#f5222d' }}>
                <WarningOutlined />
              </IconWrapper>
              <MetricValue level={3}>{outdatedDocs}</MetricValue>
              <MetricLabel>Outdated Documentation</MetricLabel>
              <Tooltip title="Files with outdated documentation">
                <Progress 
                  percent={parseFloat(((outdatedDocs / totalFiles) * 100).toFixed(0))} 
                  size="small" 
                  strokeColor="#f5222d" 
                />
              </Tooltip>
            </>
          )}
        </MetricCard>
      </Col>
      
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          {!hasAnalysis && !isAnalyzing ? (
            <NoAnalysisContent>
              <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                <BookOutlined />
              </IconWrapper>
              <AnalysisPlaceholder>README not analyzed</AnalysisPlaceholder>
              <Button 
                type="primary" 
                size="small"
                icon={<ScanOutlined />} 
                onClick={runAnalysis}
              >
                Score README
              </Button>
            </NoAnalysisContent>
          ) : isAnalyzing ? (
            <NoAnalysisContent>
              <LoadingOutlined style={{ fontSize: 24, color: '#52c41a', marginBottom: 16 }} spin />
              <Text>Analyzing README: {progress}%</Text>
            </NoAnalysisContent>
          ) : (
            <>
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
            </>
          )}
        </MetricCard>
      </Col>
      
      <Col xs={24} sm={12} md={8} lg={6}>
        <MetricCard>
          {!hasAnalysis && !isAnalyzing ? (
            <NoAnalysisContent>
              <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                <BranchesOutlined />
              </IconWrapper>
              <AnalysisPlaceholder>Coverage not analyzed</AnalysisPlaceholder>
              <Button 
                type="primary" 
                size="small"
                icon={<ScanOutlined />} 
                onClick={runAnalysis}
              >
                Check Coverage
              </Button>
            </NoAnalysisContent>
          ) : isAnalyzing ? (
            <NoAnalysisContent>
              <LoadingOutlined style={{ fontSize: 24, color: '#722ed1', marginBottom: 16 }} spin />
              <Text>Analyzing coverage: {progress}%</Text>
            </NoAnalysisContent>
          ) : (
            <>
              <IconWrapper style={{ color: '#722ed1' }}>
                <BranchesOutlined />
              </IconWrapper>
              <MetricValue level={3}>{codeCoverage}%</MetricValue>
              <MetricLabel>Code Documentation Coverage</MetricLabel>
              <Tooltip title="Percentage of functions with documentation">
                <Progress 
                  percent={codeCoverage} 
                  size="small" 
                  strokeColor={codeCoverage > 70 ? '#52c41a' : codeCoverage > 40 ? '#faad14' : '#f5222d'} 
                />
              </Tooltip>
            </>
          )}
        </MetricCard>
      </Col>
      
      {isAnalyzing && (
        <Col span={24} style={{ textAlign: 'center', marginTop: 16 }}>
          <Text type="secondary">Analyzing repository documentation... Please wait</Text>
        </Col>
      )}
    </Row>
  );
};

export default RepoMetricsCards;
