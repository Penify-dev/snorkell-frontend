import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Row, Col, Typography, Tooltip, Progress } from 'antd';
import { 
  FileOutlined, 
  WarningOutlined, 
  BookOutlined, 
  LoadingOutlined,
  CodeOutlined
} from '@ant-design/icons';
import { AnalysisReport, BasicFunctionDocAnalysis, GitAppUsageType, FunctionDetail, getGitApp } from '@app/api/git.api';
import { triggerDocGen, getAdvancedRepoAnalysisDetails, getDocGenStatus, terminateJob } from '@app/api/docgen.api';
import DocumentationMetricsModal from './DocumentationMetricsModal';
import { checkAzurePAT } from '@app/api/azure.api';
import AzurePATModal from '../AzurePATModal/AzurePATModal';
import OutdatedDocsModal from './OutdatedDocsModal'; // Import the OutdatedDocsModal
import ReadmeAnalysisModal from './ReadmeAnalysisModal'; // Import the new ReadmeAnalysisModal
import CustomTerminal, { MessageType, TerminalMessage } from '../DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import {
  languageColors,
  MetricCard,
  NoAnalysisContent,
  IconWrapper,
  MetricValue,
  MetricLabel,
  AnalysisPlaceholder,
  LanguageBar,
  LanguageSegment,
  LanguageList,
  LanguageItem,
  LanguageDot
} from './RepoMetricsCards.styles';

const { Text } = Typography;

interface RepoMetricsCardsProps {
  repoDetails: GitAppUsageType;
  onRunFullAnalysis?: (func: () => void) => void; // Change to pass the function instead
}

const RepoMetricsCards: React.FC<RepoMetricsCardsProps> = ({ repoDetails, onRunFullAnalysis }) => {
  const [hasRepoAnalysis, setHasRepoAnalysis] = useState(false);
  const [hasAdvancedRepoAnalysis, setHasAdvancedRepoAnalysis] = useState(false);
  const [hasReadMeAnalysis, setHasReadmeAnalysis] = useState(false);

  const [isDocQualityAnalyzing, setIsDocQualityAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // State for documentation metrics modal
  const [isDocMetricsModalVisible, setIsDocMetricsModalVisible] = useState(false);
  
  // New state for outdated docs modal
  const [isOutdatedDocsModalVisible, setIsOutdatedDocsModalVisible] = useState(false);
  
  // New state for README analysis modal
  const [isReadmeModalVisible, setIsReadmeModalVisible] = useState(false);
  
  const [functionDetails, setFunctionDetails] = useState<FunctionDetail[]>([]);
  const [loadingFunctionDetails, setLoadingFunctionDetails] = useState(false);
  
  // State for terminal logs modal
  const [isTerminalVisible, setIsTerminalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [currentAnalysisType, setCurrentAnalysisType] = useState<string>("");

  // Azure PAT modal state
  const [azurePATModalVisible, setAzurePATModalVisible] = useState(false);
  const [resumeAfterPat, setResumeAfterPat] = useState(false);

  // Use state for metrics instead of variables
  const [totalFunctions, setTotalFunctions] = useState(-1);
  const [documentedFunctions, setDocumentedFunctions] = useState(-1);
  const [outdatedDocs, setOutdatedDocs] = useState(0);
  const [urgentDocs, setUrgentDocs] = useState(0); // New state for urgent docs
  const [readmeScore, setReadmeScore] = useState(0);
  const [codeCoverage, setCodeCoverage] = useState(-1);
  const { repoName, organizationName: orgName } = repoDetails;
  const [lroJobId, setLroJobId] = useState('');
  const completionHandledRef = useRef(false);

  // Basic function doc analysis from repo details
  const [basicFuncDocAnalysis, setBasicFuncDocAnalysis] = useState<BasicFunctionDocAnalysis | undefined>(undefined);

  // Add state for programming languages
  const [programmingLanguages, setProgrammingLanguages] = useState<Record<string, number>>({});

  // Add a message to the terminal
  const addTerminalMessage = useCallback((content: string, type: MessageType = MessageType.INFO) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: new Date(),
      id: uuidv4()
    };
    
    setTerminalMessages(prev => [...prev, newMessage]);
  }, []);

  // Clear terminal messages
  const clearTerminalMessages = useCallback(() => {
    setTerminalMessages([]);
  }, []);

  // Function to update metrics from analysis report
  const updateMetricsFromReport = (report: AnalysisReport) => {
    if (report && report.basicFuncDocAnalysis) {
      const analysis = report.basicFuncDocAnalysis;
      setBasicFuncDocAnalysis(analysis);
      setTotalFunctions(analysis.totalFunctions);
      setDocumentedFunctions(analysis.totalDocumented);
    }
    
    if (report) {
      // Check for advanced analysis data first
      if (report.advancedFuncDocAnalysis) {
        setOutdatedDocs(report.advancedFuncDocAnalysis.outdatedDocCount || 0);
        setUrgentDocs(report.advancedFuncDocAnalysis.urgentDocCount || 0);
      }
      
      
      if(report.readmeAnalysis) {
        console.log('Readme analysis found:', report.readmeAnalysis);
        setReadmeScore(report.readmeAnalysis.calculatedQualityScore);
      }
      
    }

    if (report && report.programmingLanguages) {
      setProgrammingLanguages(report.programmingLanguages);
    }
  };

  useEffect(() => {
    console.log('RepoMetricsCards mounted with repoDetails:', repoDetails.organizationName);
    if (repoDetails?.gitAppAdvancedMeta?.analysisReport) {
      console.log('Basic function doc analysis found11111:');
      const report = repoDetails.gitAppAdvancedMeta.analysisReport;
      updateMetricsFromReport(report);
      
      if (report.basicFuncDocAnalysis?.totalFunctions > 0) {
        console.log('Basic function doc analysis found:', report.basicFuncDocAnalysis);
        setHasRepoAnalysis(true);
      }
      
      // Set other analysis flags based on report data
      if (report.advancedFuncDocAnalysis) {
        setHasAdvancedRepoAnalysis(true);
      }
      
      if (report.readmeAnalysis && report.readmeAnalysis.calculatedQualityScore >= 0) {
        setHasReadmeAnalysis(true);
      }
    }
  }, [repoDetails]);

  useEffect(() => {
    completionHandledRef.current = false;
  }, [lroJobId]);

  const documentationPercentage = Math.round((documentedFunctions / totalFunctions) * 100) || 0;
  
  const runDocQualityAnalysis = useCallback(async () => {
    if (!repoDetails?.organizationName || !repoDetails?.repoName) return;
    if (isDocQualityAnalyzing) {
      setIsTerminalVisible(true);
      return;
    }

    setIsDocQualityAnalyzing(true);
    setProgress(0);
    setLroJobId('');

    setCurrentAnalysisType('docQuality');
    setIsTerminalVisible(true);
    clearTerminalMessages();

    addTerminalMessage(
      `Starting doc-quality analysis for ${repoDetails.organizationName}/${repoDetails.repoName}`,
      MessageType.SYSTEM,
    );
    addTerminalMessage(
      `Repository: ${repoDetails.organizationName}/${repoDetails.repoName}`,
      MessageType.INFO,
    );
    addTerminalMessage(`Analysis Type: docQuality`, MessageType.INFO);

    try {
      if (repoDetails.vendor === 'AZUREDEVOPS') {
        addTerminalMessage(`Checking Azure DevOps credentials...`, MessageType.INFO);
        try {
          const patResponse = await checkAzurePAT(repoDetails.organizationName);
          if (!patResponse.isValid) {
            setIsDocQualityAnalyzing(false);
            setResumeAfterPat(true);
            setAzurePATModalVisible(true);
            addTerminalMessage(
              `Azure DevOps Personal Access Token required`,
              MessageType.WARNING,
            );
            return;
          }
          addTerminalMessage(`Azure DevOps credentials validated`, MessageType.SUCCESS);
        } catch (patError) {
          console.error('Error checking Azure PAT:', patError);
          addTerminalMessage(
            `Error checking Azure credentials: ${patError}`,
            MessageType.ERROR,
          );
          setIsDocQualityAnalyzing(false);
          return;
        }
      }

      addTerminalMessage(`Triggering analysis...`, MessageType.INFO);
      const response = await triggerDocGen(
        repoDetails.organizationName,
        repoDetails.repoName,
        repoDetails.vendor,
        'docQuality',
      );
      setLroJobId(response.lroJobId);
      addTerminalMessage(`Analysis triggered successfully`, MessageType.SUCCESS);
    } catch (error) {
      console.error('Error triggering analysis:', error);
      setIsDocQualityAnalyzing(false);
      addTerminalMessage(`Error triggering analysis: ${error}`, MessageType.ERROR);
    }
  }, [addTerminalMessage, clearTerminalMessages, isDocQualityAnalyzing, repoDetails]);

  useEffect(() => {
    onRunFullAnalysis?.(runDocQualityAnalysis);
  }, [onRunFullAnalysis, runDocQualityAnalysis]);

  // Function to fetch function details for the outdated docs modal
  const fetchFunctionDetails = async () => {
    if (!repoDetails?.organizationName || !repoDetails?.repoName || !repoDetails?.installationId) {
      console.error('Missing repository information');
      return;
    }
    
    try {
      setLoadingFunctionDetails(true);
      addTerminalMessage(`Fetching function details for ${repoDetails.organizationName}/${repoDetails.repoName}`, MessageType.INFO);
      
      let details = await getAdvancedRepoAnalysisDetails(
        repoDetails.organizationName,
        repoDetails.repoName,
        repoDetails.vendor,
        'advancedDoc'
      );
      details = details as FunctionDetail[];
      
      setFunctionDetails(details);
      addTerminalMessage(`Successfully retrieved ${details.length} function details`, MessageType.SUCCESS);
    } catch (error) {
      console.error('Error fetching function details:', error);
      addTerminalMessage(`Error fetching function details: ${error}`, MessageType.ERROR);
    } finally {
      setLoadingFunctionDetails(false);
    }
  };

  // Handler to open the documentation metrics modal
  const handleDocMetricsClick = () => {
    if (hasRepoAnalysis && !isDocQualityAnalyzing) {
      setIsDocMetricsModalVisible(true);
    }
  };

  // Handler to open the outdated docs modal
  const handleOutdatedDocsClick = () => {
    if (hasAdvancedRepoAnalysis && !isDocQualityAnalyzing) {
      setIsOutdatedDocsModalVisible(true);
      fetchFunctionDetails();
    }
  };
  
  // Handler to open the README analysis modal
  const handleReadmeAnalysisClick = () => {
    if (hasReadMeAnalysis && !isDocQualityAnalyzing) {
      setIsReadmeModalVisible(true);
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

  // Add a handler function for status updates from the terminal
  const handleStatusUpdate = (percentage: number, response?: AnalysisReport) => {
    setProgress(percentage);
    if (percentage >= 100 && !completionHandledRef.current) {
      completionHandledRef.current = true;
      setIsDocQualityAnalyzing(false);

      if (!response) {
        void (async () => {
          try {
            const gitData = await getGitApp(orgName, repoName, repoDetails.vendor);
            const latestReport = gitData?.gitAppAdvancedMeta?.analysisReport;
            if (latestReport) {
              updateMetricsFromReport(latestReport);
              setHasRepoAnalysis(!!latestReport.basicFuncDocAnalysis?.totalFunctions);
              setHasAdvancedRepoAnalysis(!!latestReport.advancedFuncDocAnalysis);
              setHasReadmeAnalysis(
                !!latestReport.readmeAnalysis &&
                  latestReport.readmeAnalysis.calculatedQualityScore >= 0,
              );
            }
          } catch (error) {
            console.error('Error fetching analysis report:', error);
          }
        })();
      }
    }

    if (response) {
      updateMetricsFromReport(response);
      setHasRepoAnalysis(!!response.basicFuncDocAnalysis?.totalFunctions);
      setHasAdvancedRepoAnalysis(!!response.advancedFuncDocAnalysis);
      setHasReadmeAnalysis(!!response.readmeAnalysis && response.readmeAnalysis.calculatedQualityScore >= 0);
      if (percentage >= 100) setIsDocQualityAnalyzing(false);
    }
  };

  // Handle PAT modal submission success
  const handlePATSubmitSuccess = () => {
    setAzurePATModalVisible(false);
    if (resumeAfterPat) {
      setResumeAfterPat(false);
      void runDocQualityAnalysis();
    }
  };
  
  // Handle PAT modal cancellation
  const handlePATModalCancel = () => {
    setAzurePATModalVisible(false);
    if (resumeAfterPat) {
      setResumeAfterPat(false);
      setIsDocQualityAnalyzing(false);
      addTerminalMessage(
        `Analysis cancelled: Azure DevOps credentials required`,
        MessageType.ERROR,
      );
    }
  };

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard 
            onClick={handleDocMetricsClick}
            style={{ cursor: hasRepoAnalysis && !isDocQualityAnalyzing ? 'pointer' : 'default' }}
          >
            {isDocQualityAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#1890ff', marginBottom: 16 }} spin />
                <Text>Analyzing doc quality: {progress}%</Text>
              </NoAnalysisContent>
            ) : !hasRepoAnalysis ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <FileOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Run Doc Quality analysis to see metrics</AnalysisPlaceholder>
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
            {isDocQualityAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#722ed1', marginBottom: 16 }} spin />
                <Text>Analyzing doc quality: {progress}%</Text>
              </NoAnalysisContent>
            ) : Object.keys(programmingLanguages).length === 0 ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <CodeOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Run Doc Quality analysis to detect languages</AnalysisPlaceholder>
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
        
        {/* Third Card - Make this clickable to show the OutdatedDocsModal */}
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard 
            onClick={handleOutdatedDocsClick}
            style={{ cursor: hasAdvancedRepoAnalysis && !isDocQualityAnalyzing ? 'pointer' : 'default' }}
          >
            {isDocQualityAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#f5222d', marginBottom: 16 }} spin />
                <Text>Analyzing doc quality: {progress}%</Text>
              </NoAnalysisContent>
            ) : !hasAdvancedRepoAnalysis ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <WarningOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Run Doc Quality analysis to detect issues</AnalysisPlaceholder>
              </NoAnalysisContent>
            ) : (
              <>
                <IconWrapper style={{ color: '#f5222d' }}>
                  <WarningOutlined />
                </IconWrapper>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <MetricValue level={3}>{outdatedDocs+(totalFunctions-documentedFunctions)}/{totalFunctions}</MetricValue>
                    <MetricLabel>Outdated Docs</MetricLabel>
                  </div>
                  <div>
                    <MetricValue level={3}>{urgentDocs}/{totalFunctions}</MetricValue>
                    <MetricLabel>Urgent Doc Issues</MetricLabel>
                  </div>
                </div>
                <Tooltip title="Documentation issues that need attention">
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <Text type="secondary">Outdated</Text>
                      <Text>{parseFloat((((outdatedDocs+(totalFunctions-documentedFunctions)) / totalFunctions) * 100).toFixed(1))}%</Text>
                    </div>
                    <Progress 
                      percent={parseFloat((((outdatedDocs+(totalFunctions-documentedFunctions)) / totalFunctions) * 100).toFixed(1))} 
                      size="small" 
                      strokeColor="#fa8c16" 
                      showInfo={false}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0 4px' }}>
                      <Text type="secondary">Urgent</Text>
                      <Text>{parseFloat(((urgentDocs / totalFunctions) * 100).toFixed(1))}%</Text>
                    </div>
                    <Progress 
                      percent={parseFloat(((urgentDocs / totalFunctions) * 100).toFixed(0))} 
                      size="small" 
                      strokeColor="#f5222d" 
                      showInfo={false}
                    />
                  </div>
                </Tooltip>
              </>
            )}
          </MetricCard>
        </Col>
        
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard
            onClick={handleReadmeAnalysisClick}
            style={{ cursor: hasReadMeAnalysis && !isDocQualityAnalyzing ? 'pointer' : 'default' }}
          >
            {isDocQualityAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#52c41a', marginBottom: 16 }} spin />
                <Text>Analyzing doc quality: {progress}%</Text>
              </NoAnalysisContent>
            ) : !hasReadMeAnalysis ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <BookOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>Run Doc Quality analysis to score README</AnalysisPlaceholder>
              </NoAnalysisContent>
            ) : (
              <>
                <IconWrapper style={{ color: '#52c41a' }}>
                  <BookOutlined />
                </IconWrapper>
                <MetricValue level={3}>{readmeScore?.toFixed(1)|| 0}%</MetricValue>
                <MetricLabel>Readme Quality Score</MetricLabel>
                <Tooltip title="Quality assessment of readme documentation">
                  <Progress 
                    percent={readmeScore?.toFixed(1)|| 0} 
                    size="small" 
                    strokeColor={readmeScore > 70 ? '#52c41a' : readmeScore > 40 ? '#faad14' : '#f5222d'} 
                  />
                </Tooltip>
              </>
            )}
          </MetricCard>
        </Col>
        
        {isDocQualityAnalyzing && (
          <Col span={24} style={{ textAlign: 'center', marginTop: 16 }}>
            <Text type="secondary">Analyzing documentation quality... Please wait</Text>
          </Col>
        )}
      </Row>

      {/* Documentation Metrics Modal */}
      <DocumentationMetricsModal
        visible={isDocMetricsModalVisible}
        onClose={() => setIsDocMetricsModalVisible(false)}
        basicFuncDocAnalysis={basicFuncDocAnalysis}
      />

      {/* Outdated Docs Modal */}
      <OutdatedDocsModal
        visible={isOutdatedDocsModalVisible}
        onClose={() => setIsOutdatedDocsModalVisible(false)}
        functionDetails={functionDetails}
        loading={loadingFunctionDetails}
        repoName={repoDetails?.repoName}
        orgName={repoDetails?.organizationName}
      />
      
      {/* Readme Analysis Modal */}
      <ReadmeAnalysisModal
        visible={isReadmeModalVisible}
        onClose={() => setIsReadmeModalVisible(false)}
        readmeAnalysis={repoDetails?.gitAppAdvancedMeta?.analysisReport?.readmeAnalysis}
        repoName={repoDetails?.repoName}
        orgName={repoDetails?.organizationName}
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
        onTerminate={terminateJob}
         // Add the terminate function
        terminalKey={currentAnalysisType}
        jobId={lroJobId}
        orgName={orgName}
        repoName={repoName}
        vendor={repoDetails.vendor}
        statusCheckFn={getDocGenStatus}
        onStatusUpdate={handleStatusUpdate} // Add the new status update handler
      />

      {/* Azure PAT Modal */}
      <AzurePATModal
        visible={azurePATModalVisible}
        onPATSubmit={handlePATSubmitSuccess}
        onCancel={handlePATModalCancel}
      />
    </>
  );
};

export default RepoMetricsCards;
