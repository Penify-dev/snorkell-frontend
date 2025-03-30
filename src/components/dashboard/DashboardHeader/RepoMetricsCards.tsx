import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Tooltip, Progress, Button, Space } from 'antd';
import { 
  FileOutlined, 
  WarningOutlined, 
  BookOutlined, 
  BranchesOutlined,
  ScanOutlined,
  LoadingOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { BasicFunctionDocAnalysis, GitAppUsageType } from '@app/api/git.api';
import { DocGenReponse, getAnanlysisRepoStatus, triggerAnanlysisRepo } from '@app/api/docgen.api';
import DocumentationMetricsModal from './DocumentationMetricsModal';

const { Title, Text } = Typography;

interface RepoMetricsCardsProps {
  repoDetails: GitAppUsageType;
  documentationStats: {
    totalFunctions: number;
    documentedFunctions: number;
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
  position: relative;
  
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

const RefreshButton = styled(Button)`
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0.6;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 1;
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
  const [hasRepoAnalysis, setHasRepoAnalysis] = useState(false);
  const [hasDetailedRepoAnalysis, setHasDetailedRepoAnalysis] = useState(false);
  const [hasReadMeAnalysis, setHasReadmeAnalysis] = useState(false);

  const [isRepoAnalyzing, setIsRepoAnalyzing] = useState(false);
  const [isDetailedRepoAnalyzing, setIsDetailedRepoAnalyzing] = useState(false);
  const [isReadMeAnalyzing, setIsReadMeAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // State for documentation metrics modal
  const [isDocMetricsModalVisible, setIsDocMetricsModalVisible] = useState(false);

  // Default values if stats are not provided
  let {
    totalFunctions = 100,
    documentedFunctions = 45,
    outdatedDocs = 12,
    readmeScore = 78,
    codeCoverage = 45
  } = documentationStats;

  // Basic function doc analysis from repo details
  const [basicFuncDocAnalysis, setBasicFuncDocAnalysis] = useState<BasicFunctionDocAnalysis | undefined>(undefined);

  useEffect(() => {
    if(repoDetails && repoDetails.gitAppMetaData && repoDetails.gitAppMetaData.analysisReport) {
      if(repoDetails.gitAppMetaData.analysisReport.basicFuncDocAnalysis) {
        const basicFuncDocAnalysis: BasicFunctionDocAnalysis = repoDetails.gitAppMetaData.analysisReport.basicFuncDocAnalysis;
        setBasicFuncDocAnalysis(basicFuncDocAnalysis);
        totalFunctions = basicFuncDocAnalysis.totalFunctions;
        documentedFunctions = basicFuncDocAnalysis.totalDocumented;
      }
      outdatedDocs = repoDetails.gitAppMetaData.analysisReport["docstrings"]["outdated_docs"] || 0;
      readmeScore = repoDetails.gitAppMetaData.analysisReport["readme"]["quality_score"] || 0;
      codeCoverage = repoDetails.gitAppMetaData.analysisReport["docstrings"]["score"] || 0;

      readmeScore = readmeScore*100 <= 0 ? 0 : readmeScore*100;
      readmeScore = parseInt(readmeScore.toString());
    }
  }, [repoDetails]);

  useEffect(() => {
    if(repoDetails && repoDetails.gitAppMetaData && repoDetails.gitAppMetaData.analysisReport) {
      if(repoDetails.gitAppMetaData.analysisReport.basicFuncDocAnalysis) {
        const basicFuncDocAnalysis: BasicFunctionDocAnalysis = repoDetails.gitAppMetaData.analysisReport.basicFuncDocAnalysis;
        if(basicFuncDocAnalysis.totalFunctions > 0) {
          setHasRepoAnalysis(true);
        }
      }
    }
  }, []);

  const documentationPercentage = Math.round((documentedFunctions / totalFunctions) * 100) || 0;
  
  const runAnalysis = async (setIsAnalyzing: React.Dispatch<React.SetStateAction<boolean>>, hasReportAnalysis: React.Dispatch<React.SetStateAction<boolean>>, analysisType?: string) => {
    setIsAnalyzing(true);
    hasReportAnalysis(false);
    const orgName = repoDetails?.organizationName;
    const id = repoDetails?.installationId;
    const repoName = repoDetails?.repoName;

    try {
      await triggerAnanlysisRepo(orgName || '', id, repoName || '', analysisType);
    } catch (error) {
      console.error('Error triggering analysis:', error);
      setIsAnalyzing(false);
      return;
    }
    let interval: NodeJS.Timeout | null = null;

    const checkProgress = async () => {
      const resp: DocGenReponse = await getAnanlysisRepoStatus(orgName || '', id, repoName || '', analysisType);
      setProgress(resp.percentage);
      if (resp.message === 'COMPLETE') {
        setIsAnalyzing(false);
        hasReportAnalysis(true);
        if (interval) {
          clearInterval(interval);
        }
        setProgress(100);
      }
    }

    
    // Simulate analysis progress
    interval = setInterval(checkProgress, 500);
  };

  // Handler to open the documentation metrics modal
  const handleDocMetricsClick = () => {
    if (hasRepoAnalysis && !isRepoAnalyzing) {
      setIsDocMetricsModalVisible(true);
    }
  };
  
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard 
            onClick={handleDocMetricsClick}
            style={{ cursor: hasRepoAnalysis && !isRepoAnalyzing ? 'pointer' : 'default' }}
          >
            {hasRepoAnalysis && !isRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, "basicdoc");
                }}
              />
            )}
            
            {!hasRepoAnalysis && !isRepoAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <FileOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>No Repository Analysis Data</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={(e) => { 
                    e.stopPropagation(); // Prevent card click handler
                    runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, "basicdoc");
                  }}
                >
                  Analyze Repository
                </Button>
              </NoAnalysisContent>
            ) : isRepoAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#1890ff', marginBottom: 16 }} spin />
                <Text>Analyzing files: {progress}%</Text>
              </NoAnalysisContent>
            ) : (
              <>
                <IconWrapper style={{ color: '#1890ff' }}>
                  <FileOutlined />
                </IconWrapper>
                <MetricValue level={3}>{documentedFunctions}/{totalFunctions}</MetricValue>
                <MetricLabel>Documented Functions</MetricLabel>
                <Tooltip title={`${documentationPercentage}% of functions have documentation`}>
                  <Progress percent={documentationPercentage} size="small" strokeColor="#1890ff" />
                </Tooltip>
              </>
            )}
          </MetricCard>
        </Col>
        
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard>
            {hasDetailedRepoAnalysis && !isDetailedRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsDetailedRepoAnalyzing, setHasDetailedRepoAnalysis, "detaildoc");
                }}
              />
            )}
            
            {!hasDetailedRepoAnalysis && !isDetailedRepoAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <WarningOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>No outdated docs data</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsDetailedRepoAnalyzing, setHasDetailedRepoAnalysis, "detaildoc")}}
                >
                  Find Issues
                </Button>
              </NoAnalysisContent>
            ) : isDetailedRepoAnalyzing ? (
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
                    percent={parseFloat(((outdatedDocs / totalFunctions) * 100).toFixed(0))} 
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
            {hasReadMeAnalysis && !isReadMeAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsReadMeAnalyzing, setHasReadmeAnalysis, "readme");
                }}
              />
            )}
            
            {!hasReadMeAnalysis && !isReadMeAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <BookOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>README not analyzed</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsReadMeAnalyzing, setHasReadmeAnalysis, "readme")}}
                >
                  Score README
                </Button>
              </NoAnalysisContent>
            ) : isReadMeAnalyzing ? (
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
            {hasDetailedRepoAnalysis && !isDetailedRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsDetailedRepoAnalyzing, setHasDetailedRepoAnalysis, undefined);
                }}
              />
            )}
            
            {!hasDetailedRepoAnalysis && !isRepoAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <BranchesOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Coverage not analyzed</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsDetailedRepoAnalyzing, setHasDetailedRepoAnalysis, undefined)}}
                >
                  Check Coverage
                </Button>
              </NoAnalysisContent>
            ) : isRepoAnalyzing ? (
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
        
        {isRepoAnalyzing && (
          <Col span={24} style={{ textAlign: 'center', marginTop: 16 }}>
            <Text type="secondary">Analyzing repository documentation... Please wait</Text>
          </Col>
        )}
      </Row>

      {/* Documentation Metrics Modal */}
      <DocumentationMetricsModal
        visible={isDocMetricsModalVisible}
        onClose={() => setIsDocMetricsModalVisible(false)}
        basicFuncDocAnalysis={basicFuncDocAnalysis}
      />
    </>
  );
};

export default RepoMetricsCards;
