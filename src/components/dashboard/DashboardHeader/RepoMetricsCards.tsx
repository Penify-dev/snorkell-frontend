import React, { useEffect, useState } from 'react';
import { Row, Col, Typography, Tooltip, Progress, Button } from 'antd';
import { 
  FileOutlined, 
  WarningOutlined, 
  BookOutlined, 
  ScanOutlined,
  LoadingOutlined,
  ReloadOutlined,
  CodeOutlined
} from '@ant-design/icons';
import { AnalysisReport, BasicFunctionDocAnalysis, GitAppUsageType, FunctionDetail } from '@app/api/git.api';
import { DocGenStatusReponse, getAnalysisRepoStatus, triggerAnalysisRepo, getAdvancedRepoAnalysisDetails } from '@app/api/docgen.api';
import DocumentationMetricsModal from './DocumentationMetricsModal';
import OutdatedDocsModal from './OutdatedDocsModal'; // Import the OutdatedDocsModal
import ReadmeAnalysisModal from './ReadmeAnalysisModal'; // Import the new ReadmeAnalysisModal
import CustomTerminal, { MessageType, TerminalMessage } from '../DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import {
  languageColors,
  MetricCard,
  NoAnalysisContent,
  IconWrapper,
  RefreshButton,
  MetricValue,
  MetricLabel,
  AnalysisPlaceholder,
  LanguageBar,
  LanguageSegment,
  LanguageList,
  LanguageItem,
  LanguageDot
} from './RepoMetricsCards.styles';
import httpApi from '@app/api/http.api';

const { Text } = Typography;

interface RepoMetricsCardsProps {
  repoDetails: GitAppUsageType;
  documentationStats: {
    totalFunctions: number;
    documentedFunctions: number;
    outdatedDocs: number;
    readmeScore: number;
    codeCoverage: number;
  };
  onRunFullAnalysis?: (func: () => void) => void; // Change to pass the function instead
}

const RepoMetricsCards: React.FC<RepoMetricsCardsProps> = ({ repoDetails, onRunFullAnalysis }) => {
  const [hasRepoAnalysis, setHasRepoAnalysis] = useState(false);
  const [hasAdvancedRepoAnalysis, setHasAdvancedRepoAnalysis] = useState(false);
  const [hasReadMeAnalysis, setHasReadmeAnalysis] = useState(false);

  const [isRepoAnalyzing, setIsRepoAnalyzing] = useState(false);
  const [isAdvancedRepoAnalyzing, setIsAdvancedRepoAnalyzing] = useState(false);
  const [isReadMeAnalyzing, setIsReadMeAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // State for documentation metrics modal
  const [isDocMetricsModalVisible, setIsDocMetricsModalVisible] = useState(false);
  
  // New state for outdated docs modal
  const [isOutdatedDocsModalVisible, setIsOutdatedDocsModalVisible] = useState(false);
  
  // New state for README analysis modal
  const [isReadmeModalVisible, setIsReadmeModalVisible] = useState(false);
  
  const [functionDetails, setFunctionDetails] = useState<FunctionDetail[]>([]);
  const [readMeDetails, setReadMeDetails] = useState<string>("");
  const [loadingFunctionDetails, setLoadingFunctionDetails] = useState(false);
  
  // State for terminal logs modal
  const [isTerminalVisible, setIsTerminalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [currentAnalysisType, setCurrentAnalysisType] = useState<string>("");

  // Use state for metrics instead of variables
  const [totalFunctions, setTotalFunctions] = useState(-1);
  const [documentedFunctions, setDocumentedFunctions] = useState(-1);
  const [outdatedDocs, setOutdatedDocs] = useState(0);
  const [urgentDocs, setUrgentDocs] = useState(0); // New state for urgent docs
  const [readmeScore, setReadmeScore] = useState(0);
  const [codeCoverage, setCodeCoverage] = useState(-1);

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
      // Check for advanced analysis data first
      if (report.advancedFuncDocAnalysis) {
        setOutdatedDocs(report.advancedFuncDocAnalysis.outdatedDocCount || 0);
        setUrgentDocs(report.advancedFuncDocAnalysis.urgentDocCount || 0);
      }
      
      
      if(report.readmeAnalysis) {
        setReadmeScore(report.readmeAnalysis.calculatedQualityScore);
      }
      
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
      if (report.advancedFuncDocAnalysis) {
        setHasAdvancedRepoAnalysis(true);
      }
      
      if (report.readmeAnalysis && report.readmeAnalysis.calculatedQualityScore >= 0) {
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
      addTerminalMessage(`Triggering analysis...`, MessageType.INFO);
      await triggerAnalysisRepo(orgName || '', id, repoName || '', analysisType);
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
        const resp: DocGenStatusReponse = await getAnalysisRepoStatus(orgName || '', id, repoName || '', analysisType);
        setProgress(resp.percentage);
        function processMessage(message: string) {
          if (message === 'TERMINATED') {
            setIsAnalyzing(false);
            hasReportAnalysis(true);
            if (interval) {
              clearInterval(interval);
            }
            setProgress(100);
          }
          
          if (message === 'COMPLETE') {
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
        }
        
        if (resp.messages) {
          // Process multiple messages if they exist
          const allMessages = resp.messages.split('\n');
          allMessages.forEach(msg => {
            if (msg.trim()) {
              // Try to parse message format if it uses our standard format
              const parts = msg.split('::');
              if (parts.length >= 3) {
                const [messageType, timestamp, ...content] = parts;
                const messageContent = content.join('::');
                processMessage(messageContent);
                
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
                processMessage(msg);
              }
            }
          });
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

  const fetchReadMeDetails = async () => {
    if (!repoDetails?.organizationName || !repoDetails?.repoName || !repoDetails?.installationId) {
      console.error('Missing repository information');
      return;
    }
    try {
      setLoadingFunctionDetails(true);
      addTerminalMessage(`Fetching README details for ${repoDetails.organizationName}/${repoDetails.repoName}`, MessageType.INFO);
      let details = await getAdvancedRepoAnalysisDetails(
        repoDetails.organizationName,
        repoDetails.repoName,
        'readme'
      );
      details = details as Record<string, string>;
      if(details && details["content"]) {
        setReadMeDetails(details["content"]);
      }
      // Add handling for suggestion
      if(details && details["suggestion"]) {
        setReadmeSuggestion(details["suggestion"]);
        addTerminalMessage(`Successfully retrieved README suggestion`, MessageType.SUCCESS);
      }
      addTerminalMessage(`Successfully retrieved README details`, MessageType.SUCCESS);
    } catch (error) {
      console.error('Error fetching README details:', error);
      addTerminalMessage(`Error fetching README details: ${error}`, MessageType.ERROR);
    } finally {
      setLoadingFunctionDetails(false);
    }
  };

  // Handler to open the documentation metrics modal
  const handleDocMetricsClick = () => {
    if (hasRepoAnalysis && !isRepoAnalyzing) {
      setIsDocMetricsModalVisible(true);
    }
  };

  // Handler to open the outdated docs modal
  const handleOutdatedDocsClick = () => {
    if (hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing) {
      setIsOutdatedDocsModalVisible(true);
      fetchFunctionDetails();
    }
  };
  
  // Handler to open the README analysis modal
  const handleReadmeAnalysisClick = () => {
    if (hasReadMeAnalysis && !isReadMeAnalyzing) {
      setIsReadmeModalVisible(true);
      fetchReadMeDetails();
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
  
  // Add a new function to terminate the current analysis process
  const terminateAnalysis = async () => {
    const orgName = repoDetails?.organizationName;
    const id = repoDetails?.installationId;
    const repoName = repoDetails?.repoName;
    
    // First add a message to the terminal to indicate termination request
    addTerminalMessage("Attempting to terminate the current process...", MessageType.WARNING);
    
    try {
      // Call the same status API but with "terminate" endpoint
      let url = `/v1/git/analyze/repo`;
      url = currentAnalysisType ? `${url}/${currentAnalysisType}` : url;
      url = `${url}/terminate`; // Use "terminate" instead of "status"
      
      const data = {
        repo_access_key: `${id}`,
        git_repo: {
          repo_name: repoName,
          organization_name: orgName,
        },
        vendor: 'GITHUB',
      };
      
      // Use the same API structure but with the terminate endpoint
      const response = await httpApi.post(url, { ...data });
      
      if (response.status === 200) {
        addTerminalMessage("Process termination request sent successfully", MessageType.SUCCESS);
        
        // Reset the analysis states based on current type
        if (currentAnalysisType === "basicDoc") {
          setIsRepoAnalyzing(false);
        } else if (currentAnalysisType === "advancedDoc") {
          setIsAdvancedRepoAnalyzing(false);
        } else if (currentAnalysisType === "readme") {
          setIsReadMeAnalyzing(false);
        }
      } else {
        addTerminalMessage(`Failed to terminate process. Status: ${response.status}`, MessageType.ERROR);
      }
    } catch (error) {
      console.error("Error terminating analysis:", error);
      addTerminalMessage(`Error terminating process: ${error}`, MessageType.ERROR);
    }
  };

  // Function to get color for language
  const getLanguageColor = (language: string): string => {
    return languageColors[language] || languageColors.default;
  };

  // Function to run full documentation analysis
  const runFullDocumentationAnalysis = async () => {
    setIsTerminalVisible(true);
    clearTerminalMessages();
    
    // Set all analysis states to loading
    setIsRepoAnalyzing(true);
    setIsAdvancedRepoAnalyzing(true);
    setIsReadMeAnalyzing(true);
    
    // Reset the analysis flags
    setHasRepoAnalysis(false);
    setHasAdvancedRepoAnalysis(false);
    setHasReadmeAnalysis(false);
    
    const orgName = repoDetails?.organizationName;
    const id = repoDetails?.installationId;
    const repoName = repoDetails?.repoName;
    
    addTerminalMessage(`Starting full documentation analysis for ${orgName}/${repoName}`, MessageType.SYSTEM);
    setCurrentAnalysisType("fullAnalysis");
    
    try {
      // First trigger basic doc analysis
      addTerminalMessage(`Triggering Full Documentation analysis...`, MessageType.INFO);
      await triggerAnalysisRepo(orgName || '', id, repoName || '', "fullAnalysis");
      
      addTerminalMessage(`All analysis tasks triggered successfully`, MessageType.SUCCESS);
    } catch (error) {
      console.error('Error triggering full analysis:', error);
      addTerminalMessage(`Error triggering analysis: ${error}`, MessageType.ERROR);
      
      // Reset loading states on error
      setIsRepoAnalyzing(false);
      setIsAdvancedRepoAnalyzing(false);
      setIsReadMeAnalyzing(false);
      return;
    }
    
    let interval: NodeJS.Timeout | null = null;
    
    const checkAllProgress = async () => {
      try {
        // Check basic doc status
        const basicResp = await getAnalysisRepoStatus(orgName || '', id, repoName || '', "fullAnalysis");
        setProgress(basicResp.percentage);
        if (basicResp.messages === 'COMPLETE' || basicResp.messages === 'TERMINATED') {
            setHasRepoAnalysis(true);
          setIsRepoAnalyzing(false);
          addTerminalMessage(`Basic documentation analysis completed`, MessageType.SUCCESS);
          
          // Update metrics from basic analysis
          if (basicResp.output) {
            const report = basicResp.output as AnalysisReport;
            updateMetricsFromReport(report);
          }
          if (interval) {
            clearInterval(interval);
          }
          addTerminalMessage(`Full documentation analysis completed successfully!`, MessageType.SUCCESS);
          setProgress(100);
        }

      } catch (err) {
        console.error('Error checking status:', err);
        addTerminalMessage(`Error checking status: ${err}`, MessageType.ERROR);
      }
    };
    
    // Start checking progress
    addTerminalMessage(`Checking analysis progress...`, MessageType.COMMAND);
    interval = setInterval(checkAllProgress, 5000);
    
    // Return cleanup function
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  };
  
  // Expose runFullDocumentationAnalysis to parent component using useEffect
  React.useEffect(() => {
    if (onRunFullAnalysis) {
      // Pass the function to the parent component
      onRunFullAnalysis(runFullDocumentationAnalysis);
    }
  }, [onRunFullAnalysis]);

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
                  runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, "basicDoc");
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
                    runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, "basicDoc");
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
                  onClick={() =>{ runAnalysis(setIsRepoAnalyzing, setHasRepoAnalysis, 'basicDoc')}}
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
        
        {/* Third Card - Make this clickable to show the OutdatedDocsModal */}
        <Col xs={24} sm={12} md={8} lg={6}>
          <MetricCard 
            onClick={handleOutdatedDocsClick}
            style={{ cursor: hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing ? 'pointer' : 'default' }}
          >
            {hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing && (
              <RefreshButton 
                type="text" 
                size="small" 
                icon={<ReloadOutlined />} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  runAnalysis(setIsAdvancedRepoAnalyzing, setHasAdvancedRepoAnalysis, "advancedDoc");
                }}
              />
            )}
            
            {!hasAdvancedRepoAnalysis && !isAdvancedRepoAnalyzing ? (
              <NoAnalysisContent>
                <IconWrapper style={{ color: '#d9d9d9', justifyContent: 'center' }}>
                  <WarningOutlined />
                </IconWrapper>
                <AnalysisPlaceholder>No documentation issues data</AnalysisPlaceholder>
                <Button 
                  type="primary" 
                  size="small"
                  icon={<ScanOutlined />} 
                  onClick={() =>{ runAnalysis(setIsAdvancedRepoAnalyzing, setHasAdvancedRepoAnalysis, "advancedDoc")}}
                >
                  Find Issues
                </Button>
              </NoAnalysisContent>
            ) : isAdvancedRepoAnalyzing ? (
              <NoAnalysisContent>
                <LoadingOutlined style={{ fontSize: 24, color: '#f5222d', marginBottom: 16 }} spin />
                <Text>Finding documentation issues: {progress}%</Text>
              </NoAnalysisContent>
            ) : (
              <>
                <IconWrapper style={{ color: '#f5222d' }}>
                  <WarningOutlined />
                </IconWrapper>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <MetricValue level={3}>{outdatedDocs}/{documentedFunctions}</MetricValue>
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
                      <Text>{parseFloat(((outdatedDocs / totalFunctions) * 100).toFixed(1))}%</Text>
                    </div>
                    <Progress 
                      percent={parseFloat(((outdatedDocs / totalFunctions) * 100).toFixed(0))} 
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
            style={{ cursor: hasReadMeAnalysis && !isReadMeAnalyzing ? 'pointer' : 'default' }}
          >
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
                  onClick={(e) => { 
                    e.stopPropagation();
                    runAnalysis(setIsReadMeAnalyzing, setHasReadmeAnalysis, "readme")
                  }}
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
                <MetricValue level={3}>{readmeScore.toFixed(1)}%/100</MetricValue>
                <MetricLabel>Readme Quality Score</MetricLabel>
                <Tooltip title="Quality assessment of readme documentation">
                  <Progress 
                    percent={readmeScore.toFixed(1)} 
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
        readmeAnalysis={repoDetails?.gitAppMetaData?.analysisReport?.readmeAnalysis}
        repoName={repoDetails?.repoName}
        orgName={repoDetails?.organizationName}
        readmeSuggestion={readMeDetails}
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
        onTerminate={terminateAnalysis} // Add the terminate function
        isProcessing={isRepoAnalyzing || isAdvancedRepoAnalyzing || isReadMeAnalyzing} // Pass a boolean indicating if any process is running
        percentageCompleted={progress}
      />
    </>
  );
};

export default RepoMetricsCards;
