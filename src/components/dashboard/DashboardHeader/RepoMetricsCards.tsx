import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Tooltip, Progress, Button, Space, Modal } from 'antd';
import { 
  FileOutlined, 
  WarningOutlined, 
  BookOutlined, 
  BranchesOutlined,
  ScanOutlined,
  LoadingOutlined,
  ReloadOutlined,
  CloseOutlined,
  CodeOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { AnalysisReport, BasicFunctionDocAnalysis, GitAppUsageType } from '@app/api/git.api';
import { DocGenReponse, getAnanlysisRepoStatus, triggerAnanlysisRepo } from '@app/api/docgen.api';
import DocumentationMetricsModal from './DocumentationMetricsModal';
import CustomTerminal, { MessageType, TerminalMessage } from '../DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';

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

// Theme constants for consistent styling
const theme = {
  colors: {
    primary: '#1890ff',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    purple: '#722ed1',
    inactive: '#d9d9d9',
    textSecondary: 'rgba(0, 0, 0, 0.6)',
    textMuted: 'rgba(0, 0, 0, 0.45)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '20px',
  },
  borderRadius: {
    default: '10px',
    sm: '4px',
  },
  shadows: {
    card: '0 2px 8px rgba(0, 0, 0, 0.08)',
    cardHover: '0 4px 12px rgba(0, 0, 0, 0.12)',
  },
  transitions: {
    default: 'all 0.3s',
    fast: 'all 0.2s',
  },
};

// Card components
const MetricCard = styled(Card)`
  height: 100%;
  border-radius: ${theme.borderRadius.default};
  box-shadow: ${theme.shadows.card};
  transition: ${theme.transitions.default};
  overflow: hidden;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.cardHover};
  }

  .ant-card-body {
    padding: ${theme.spacing.lg};
  }
`;

const NoAnalysisContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  padding: ${theme.spacing.lg} ${theme.spacing.sm};
`;

// Card element components
const IconWrapper = styled.div`
  font-size: 32px;
  margin-bottom: ${theme.spacing.sm};
  display: flex;
  align-items: center;
  
  .anticon {
    opacity: 0.8;
  }
`;

const RefreshButton = styled(Button)`
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  opacity: 0.6;
  transition: ${theme.transitions.fast};
  
  &:hover {
    opacity: 1;
  }
`;

const MetricValue = styled(Title)`
  margin: 0 !important;
  line-height: 1.1 !important;
`;

const MetricLabel = styled(Text)`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
  display: block;
  margin-bottom: ${theme.spacing.sm};
`;

const AnalysisPlaceholder = styled(Text)`
  color: ${theme.colors.textMuted};
  font-size: 12px;
  margin-top: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
`;

// Language visualization components
const LanguageBar = styled.div`
  display: flex;
  height: 8px;
  border-radius: ${theme.borderRadius.sm};
  overflow: hidden;
  margin-top: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

const LanguageSegment = styled.div<{ color: string; width: string }>`
  background-color: ${props => props.color};
  width: ${props => props.width};
  height: 100%;
`;

const LanguageList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};
`;

const LanguageItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const LanguageDot = styled.div<{ color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;

// Map of language to color - common GitHub language colors
const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  // Add more languages as needed
  default: '#8257e5'
};

const RepoMetricsCards: React.FC<RepoMetricsCardsProps> = ({ repoDetails, documentationStats }) => {
  const [hasRepoAnalysis, setHasRepoAnalysis] = useState(false);
  const [hasAdvancedRepoAnalysis, setHasAdvancedRepoAnalysis] = useState(false);
  const [hasReadMeAnalysis, setHasReadmeAnalysis] = useState(false);

  const [isRepoAnalyzing, setIsRepoAnalyzing] = useState(false);
  const [isAdvancedRepoAnalyzing, setIsAdvancedRepoAnalyzing] = useState(false);
  const [isReadMeAnalyzing, setIsReadMeAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // State for documentation metrics modal
  const [isDocMetricsModalVisible, setIsDocMetricsModalVisible] = useState(false);
  
  // State for terminal logs modal
  const [isTerminalVisible, setIsTerminalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [currentAnalysisType, setCurrentAnalysisType] = useState<string>("");

  // Use state for metrics instead of variables
  const [totalFunctions, setTotalFunctions] = useState(documentationStats?.totalFunctions || 100);
  const [documentedFunctions, setDocumentedFunctions] = useState(documentationStats?.documentedFunctions || 45);
  const [outdatedDocs, setOutdatedDocs] = useState(documentationStats?.outdatedDocs || 12);
  const [readmeScore, setReadmeScore] = useState(documentationStats?.readmeScore || 78);
  const [codeCoverage, setCodeCoverage] = useState(documentationStats?.codeCoverage || 45);

  // Basic function doc analysis from repo details
  const [basicFuncDocAnalysis, setBasicFuncDocAnalysis] = useState<BasicFunctionDocAnalysis | undefined>(undefined);

  // Add state for programming languages
  const [programmingLanguages, setProgrammingLanguages] = useState<Record<string, number>>({});

  // Add a message to the terminal
  const addTerminalMessage = (content: string, type: MessageType = MessageType.INFO) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: new Date(),
      id: uuidv4()
    };
    
    setTerminalMessages(prev => [...prev, newMessage]);
  };

  // Clear terminal messages
  const clearTerminalMessages = () => {
    setTerminalMessages([]);
  };

  // Function to update metrics from analysis report
  const updateMetricsFromReport = (report: AnalysisReport) => {
    if (report && report.basicFuncDocAnalysis) {
      const analysis = report.basicFuncDocAnalysis;
      setBasicFuncDocAnalysis(analysis);
      setTotalFunctions(analysis.totalFunctions);
      setDocumentedFunctions(analysis.totalDocumented);
    }
    
    if (report) {
      setOutdatedDocs(report["docstrings"]?.["outdated_docs"] || 0);
      
      let score = report["readme"]?.["quality_score"] || 0;
      score = score * 100 <= 0 ? 0 : score * 100;
      setReadmeScore(parseInt(score.toString()));
      
      setCodeCoverage(report["docstrings"]?.["score"] || 0);
    }

    if (report && report.programmingLanguages) {
      setProgrammingLanguages(report.programmingLanguages);
    }
  };

  useEffect(() => {
    if (repoDetails?.gitAppMetaData?.analysisReport) {
      const report = repoDetails.gitAppMetaData.analysisReport;
      updateMetricsFromReport(report);
      
      if (report.basicFuncDocAnalysis?.totalFunctions > 0) {
        setHasRepoAnalysis(true);
      }
      
      // Set other analysis flags based on report data
      if (report["docstrings"] && Object.keys(report["docstrings"]).length > 0) {
        setHasAdvancedRepoAnalysis(true);
      }
      
      if (report["readme"] && Object.keys(report["readme"]).length > 0) {
        setHasReadmeAnalysis(true);
      }
    }
  }, [repoDetails]);

  const documentationPercentage = Math.round((documentedFunctions / totalFunctions) * 100) || 0;
  
  const runAnalysis = async (setIsAnalyzing: React.Dispatch<React.SetStateAction<boolean>>, hasReportAnalysis: React.Dispatch<React.SetStateAction<boolean>>, analysisType?: string) => {
    setIsAnalyzing(true);
    hasReportAnalysis(false);
    const orgName = repoDetails?.organizationName;
    const id = repoDetails?.installationId;
    const repoName = repoDetails?.repoName;
    
    // Set current analysis type and show terminal
    setCurrentAnalysisType(analysisType || "coverage");
    setIsTerminalVisible(true);
    clearTerminalMessages();
    
    // Add initial messages
    addTerminalMessage(`Starting ${analysisType || "coverage"} analysis for ${orgName}/${repoName}`, MessageType.SYSTEM);
    addTerminalMessage(`Repository: ${orgName}/${repoName}`, MessageType.INFO);
    addTerminalMessage(`Analysis Type: ${analysisType || "coverage"}`, MessageType.INFO);

    try {
      addTerminalMessage(`Triggering analysis...`, MessageType.COMMAND);
      await triggerAnanlysisRepo(orgName || '', id, repoName || '', analysisType);
      addTerminalMessage(`Analysis triggered successfully`, MessageType.SUCCESS);
    } catch (error) {
      console.error('Error triggering analysis:', error);
      setIsAnalyzing(false);
      addTerminalMessage(`Error triggering analysis: ${error}`, MessageType.ERROR);
      return;
    }
    
    let interval: NodeJS.Timeout | null = null;

    const checkProgress = async () => {
      try {
        const resp: DocGenReponse = await getAnanlysisRepoStatus(orgName || '', id, repoName || '', analysisType);
        setProgress(resp.percentage);
        
        // Log progress updates
        addTerminalMessage(`Progress: ${resp.percentage}%`, MessageType.SYSTEM);
        
        if (resp.message && resp.message !== "COMPLETE") {
          // Process multiple messages if they exist
          const allMessages = resp.message.split('\n');
          allMessages.forEach(msg => {
            if (msg.trim()) {
              // Try to parse message format if it uses our standard format
              const parts = msg.split('::');
              if (parts.length >= 3) {
                const [messageType, timestamp, ...content] = parts;
                const messageContent = content.join('::');
                
                let type = MessageType.INFO;
                switch(messageType) {
                  case 'ERROR': type = MessageType.ERROR; break;
                  case 'WARNING': type = MessageType.WARNING; break;
                  case 'SUCCESS': type = MessageType.SUCCESS; break;
                  case 'COMMAND': type = MessageType.COMMAND; break;
                  case 'URL': type = MessageType.URL; break;
                  case 'DEBUG': type = MessageType.DEBUG; break;
                }
                
                addTerminalMessage(messageContent, type);
              } else {
                // Otherwise just add as regular info
                addTerminalMessage(msg, MessageType.INFO);
              }
            }
          });
        }
        
        if (resp.message === 'COMPLETE') {
          setIsAnalyzing(false);
          hasReportAnalysis(true);
          if (interval) {
            clearInterval(interval);
          }
          setProgress(100);
          addTerminalMessage(`Analysis completed successfully!`, MessageType.SUCCESS);
          //type of resp.output is AnalysisReport
          if (resp.output) {
            addTerminalMessage(`Analysis report generated successfully`, MessageType.SUCCESS);
            //typecast resp.output to AnalysisReport
            const report = resp.output as AnalysisReport;
            console.log('Analysis report:', report);
            updateMetricsFromReport(report);
          }
        }
      } catch (err) {
        console.error('Error checking status:', err);
        addTerminalMessage(`Error checking status: ${err}`, MessageType.ERROR);
      }
    }
    
    // Check progress
    addTerminalMessage(`Checking analysis progress...`, MessageType.COMMAND);
    interval = setInterval(checkProgress, 3000);
    
    // Return cleanup function
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    }
  };

  // Handler to open the documentation metrics modal
  const handleDocMetricsClick = () => {
    if (hasRepoAnalysis && !isRepoAnalyzing) {
      setIsDocMetricsModalVisible(true);
    }
  };

  // Handle closing terminal modal
  const handleCloseTerminal = () => {
    setIsTerminalVisible(false);
  };

  // Handle clearing terminal
  const handleClearTerminal = () => {
    clearTerminalMessages();
  };
  
  // Function to get color for language
  const getLanguageColor = (language: string): string => {
    return languageColors[language] || languageColors.default;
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
            {hasRepoAnalysis && !isRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, undefined);
                }}
              />
            )}
            
            {(!hasRepoAnalysis && !isRepoAnalyzing) || Object.keys(programmingLanguages).length === 0 ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <CodeOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Languages not analyzed</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, 'basicdoc')}}
                >
                  Analyze Languages
                </Button>
              </NoAnalysisContent>
            ) : isRepoAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#722ed1', marginBottom: 16 }} spin />
                <Text>Analyzing repository: {progress}%</Text>
              </NoAnalysisContent>
            ) : (
              <>
                <IconWrapper style={{ color: '#722ed1' }}>
                  <CodeOutlined />
                </IconWrapper>
                <MetricLabel>Programming Languages</MetricLabel>
                
                {/* Language Bar - Horizontal stacked bar showing language proportions */}
                <LanguageBar>
                  {Object.entries(programmingLanguages)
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
                
                {/* Language items with percentages */}
                <LanguageList>
                  {Object.entries(programmingLanguages)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 4) // Show top 4 languages
                    .map(([language, percentage]) => (
                      <LanguageItem key={language}>
                        <LanguageDot color={getLanguageColor(language)} />
                        <Text>{language} {percentage.toFixed(1)}%</Text>
                      </LanguageItem>
                    ))
                  }
                  {Object.keys(programmingLanguages).length > 4 && (
                    <LanguageItem>
                      <Text type="secondary">+{Object.keys(programmingLanguages).length - 4} more</Text>
                    </LanguageItem>
                  )}
                </LanguageList>
              </>
            )}
          </MetricCard>
        </Col>
        
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard>
            {hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsAdvancedRepoAnalyzing, setHasAdvancedRepoAnalysis, "detaildoc");
                }}
              />
            )}
            
            {!hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <WarningOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>No outdated docs data</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsAdvancedRepoAnalyzing, setHasAdvancedRepoAnalysis, "detaildoc")}}
                >
                  Find Issues
                </Button>
              </NoAnalysisContent>
            ) : isAdvancedRepoAnalyzing ? (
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

      {/* Replace Modal with direct CustomTerminal */}
      <CustomTerminal
        messages={terminalMessages}
        title={`${currentAnalysisType || 'Repository'} Analysis Progress`}
        height="500px"
        onClear={handleClearTerminal}
        isModal={true}
        visible={isTerminalVisible}
        onClose={handleCloseTerminal}
      />
    </>
  );
};

export default RepoMetricsCards;
