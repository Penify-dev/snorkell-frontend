import React, { useState, useEffect, useCallback } from 'react';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  LoadingOutlined,
  RocketOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
  InfoCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex, Progress, Badge, Tooltip, Divider, Alert } from 'antd';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getCurrencySymbol, media } from '@app/utils/utils';
import { DocGenReponse } from '@app/api/docgen.api';
import { Button } from 'antd';
import { GitAppUsageType, PlanType } from '@app/api/git.api';
import { exchangeRateApi, getLocationApi } from '@app/api/analytics.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';
import { cashfreeStandardCheckout } from '@app/api/cashfree.api';
import { convertPrices } from '@app/utils/utils';
import { getPlanPrice, PlanTypes } from '@app/api/payment.api';
import { Loading } from '@app/components/common/Loading/Loading';
import { StyledBaseCard, StyledModal } from './DocumentationCard.style';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import CustomTerminal, { MessageType, TerminalMessage } from './CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import httpApi from '@app/api/http.api';

const { Text } = Typography;

// Enhanced styled components for better visual appeal
const EnhancedCard = styled(BaseCard)`
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: none;
  padding-bottom: 15px;

`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 16px;
  margin: 15px;
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LimitInfo = styled.div`
  display: flex;
  align-items: flex-start;
  margin-left: 16px;
  margin-right: 16px;
  background-color: #F8FAFF;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid #E5EDFF;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(to bottom, #1890ff, #69c0ff);
  }
`;

const LimitIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 16px;
  background-color: #1890ff;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(24, 144, 255, 0.2);
  font-size: 18px;
  flex-shrink: 0;
`;

const LimitContent = styled.div`
  flex: 1;
`;

const LimitTitle = styled(Text)`
  display: block;
  font-size: 14px;
  margin-bottom: 4px;
`;

const LimitValue = styled(Text)`
  font-size: 14px;
`;

const LimitDescription = styled(Text)`
  display: block;
  margin-top: 6px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 13px;
`;

const ActionButton = styled(BaseButton)`
  min-width: 160px;
  height: 42px;
  border-radius: 8px;
  padding: 0 16px;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 2px 6px rgba(24, 144, 255, 0.2);
  
  &.ant-btn-primary {
    background: #1890ff;
    border: none;
    
    &:hover, &:focus {
      background: #40a9ff;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
    }
    
    &:disabled {
      background: #bfbfbf;
      color: rgba(0, 0, 0, 0.25);
      transform: none;
      box-shadow: none;
    }
  }
`;

const SecondaryButton = styled(BaseButton)`
  width: 42px;
  height: 42px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .anticon {
    font-size: 16px;
  }
`;

const InfoBadge = styled(Badge)`
  .ant-badge-count {
    background: ${props => props.color || '#1890ff'};
    box-shadow: none;
    padding: 0 8px;
    border-radius: 10px;
    height: 20px;
    line-height: 20px;
    font-size: 12px;
    font-weight: 500;
  }
`;

const ProgressContainer = styled.div`
  margin-top: 20px;
  background: #f6f9fd;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e6f7ff;
`;

const ProgressBarOuter = styled.div`
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 12px;
`;

const ProgressBarInner = styled.div<{ percent: number }>`
  height: 100%;
  width: ${props => props.percent}%;
  background: ${props => 
    props.percent < 30 ? '#1890ff' : 
    props.percent < 70 ? 'linear-gradient(90deg, #1890ff, #52c41a)' : 
    '#52c41a'
  };
  border-radius: 4px;
  transition: width 0.3s ease, background 0.3s ease;
`;

const ProgressStatus = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
`;

const TerminalWrapper = styled.div`
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
`;

const ButtonContainer = styled(Flex)`
  justify-content: flex-end;
  padding-top: 5px;
  padding-right: 16px;
  background-color: rgba(250, 250, 250, 0.5);
`;

const ActionButtonWrapper = styled.div`
  margin-right: 12px;
  
  @media (max-width: 576px) {
    margin-right: 8px;
  }
`;

interface DocumentationCardProps {
  title: string;
  docType: string;
  repoDetails: GitAppUsageType;
  additionalMessage?: string;
  docBackendFn: (
    org_name: string,
    installation_id: number,
    repo_name: string,
  ) => Promise<{ message: string; in_progress: boolean }>;
  docBackendFnStatus: (
    org_name: string,
    installation_id: number,
    repo_name: string,
    
  ) => Promise<DocGenReponse>;
  className?: string;
  // Indicates that the user must be premium or buy doc generation
  requiresPremiumAccess?: boolean;
}

const docModelPricingData = {
  "price_full_repo_8_march_2025": "0",
  "price_pro_monthly_8_march_2025": "0",
}

const DocumentationCard: React.FC<DocumentationCardProps> = ({
  title,
  docType,
  repoDetails,
  docBackendFn,
  docBackendFnStatus,
  className,
  requiresPremiumAccess,
  additionalMessage = '',
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { notification } = useFeedback();
  const { repoName, orgName } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [isLoading, setLoading] = useState(false);
  const id: number = parseInt(params.get('id') as string);
  const [exchangeRateUSDToINR, setExchangeRateUSDToINR] = useState(83);


  // Terminal and progress states
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isStarted, setIsStarted] = useState({ message: '', inProgress: false, percentage: 0 });
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);

  // Controls the “premium required” modal
  const [premiumModalVisible, setPremiumModalVisible] = useState(false);
  const [currency, setCurrency] = useState('USD');

  const analysisDashboardHelperKey = `hideAnalysisDashboardHelper.docgen.${repoName}.${orgName}`;
  const analysisDashboardHelperValue = localStorage.getItem(analysisDashboardHelperKey);
  console.log('analysisDashboardHelperValue', analysisDashboardHelperValue);
  

  // Load any existing logs from localStorage
  useEffect(() => {
    const storageKey = `terminalMessages-${orgName}/${repoName}-${docType}`;
    const storedMessages = localStorage.getItem(storageKey);
    
    if (storedMessages) {
      try {
        setTerminalMessages(JSON.parse(storedMessages));
      } catch (e) {
        console.error('Failed to parse stored terminal messages', e);
        initializeTerminalWithWelcomeMessage();
      }
    } else {
      initializeTerminalWithWelcomeMessage();
    }
    
    const shouldShowTerminal = !(analysisDashboardHelperValue === null);
    setIsTerminalOpen(shouldShowTerminal);
  }, [orgName, repoName, docType]);

  const initializeTerminalWithWelcomeMessage = () => {
    const welcomeMessage = {
      content: `Welcome to ${docType} Documentation Generator`,
      type: MessageType.SYSTEM,
      timestamp: new Date(),
      id: uuidv4()
    };
    
    setTerminalMessages([welcomeMessage]);
    saveMessagesToLocalStorage([welcomeMessage]);
  };

  // Save terminal messages to localStorage
  const saveMessagesToLocalStorage = (messages: TerminalMessage[]) => {
    const storageKey = `terminalMessages-${orgName}/${repoName}-${docType}`;
    localStorage.setItem(storageKey, JSON.stringify(messages));
  };

  // The actual doc generation call
  const startDocGeneration = () => {
    // Set the localStorage flag to hide the documentation helper
    
    localStorage.setItem(analysisDashboardHelperKey, 'true');
    console.log('analysisDashboardHelperKey11', localStorage.getItem(analysisDashboardHelperKey));
    docBackendFn(orgName || '', id, repoName || '')
      .then((response) => {
        notification.success({ message: response.message });
        setIsStarted({ message: response.message, inProgress: response.in_progress, percentage: 0 });
        setIsTerminalOpen(true);
        initTerminalData();
        
        // Add first message to terminal
        addMessage('Starting documentation generation...', MessageType.SYSTEM);
        addMessage(`Repository: ${orgName}/${repoName}`, MessageType.INFO);
        addMessage(`Documentation type: ${docType}`, MessageType.INFO);
        addMessage('Initializing...', MessageType.COMMAND);
        
        setIsStarted({ message: '', inProgress: true, percentage: 0 });
      })
      .catch((err) => {
        notification.error({ message: err });
        setIsStarted({ message: '', inProgress: false, percentage: 0 });
        addMessage(`Error: ${err}`, MessageType.ERROR);
      });
  };

  // Handle user click for doc generation
  const triggerDocStringGen = useCallback(() => {
    if (requiresPremiumAccess) {
      setPremiumModalVisible(true);
    } else {
      startDocGeneration();
    }
  }, [requiresPremiumAccess, orgName, id, repoName, docBackendFn, notification]);

  // Poll for doc generation status if in progress
  useEffect(() => {
    if (isStarted.inProgress) {
      const checkStatus = async () => {
        try {
          const resp = await docBackendFnStatus(orgName || '', id, repoName || '');
          if (resp.message === 'COMPLETE') {
            setIsStarted((prev) => ({ ...prev, inProgress: false, percentage: 100 }));
            addMessage('Documentation generation complete!', MessageType.SUCCESS);
          } else {
            setIsStarted((prev) => ({ ...prev, message: resp.message, percentage: resp.percentage }));
            // if (resp.message.includes('error') || resp.message.includes('failed')) {
            //   messageType = MessageType.ERROR;
            // } else if (resp.message.includes('processing') || resp.message.includes('scanning')) {
            //   messageType = MessageType.SYSTEM;
            // } else if (resp.message.includes('success') || resp.message.includes('complete')) {
            //   messageType = MessageType.SUCCESS;
            // } else if (resp.message.includes('warning')) {
            //   messageType = MessageType.WARNING;
            // } else if (resp.message.match(/\{.*\}/) || resp.message.includes('import') || resp.message.includes('function')) {
            //   messageType = MessageType.CODE;
            // }
            
            // Determine message type based on content
            let allMessages = resp.message.split('\n');
            allMessages = allMessages.filter((msg) => msg.trim() !== '');
            allMessages.forEach((msg) => {
              const [messageType, ts, message] = msg.split('::');
              let timeS = new Date();
              try {
                timeS = new Date(ts);
              }
              catch (e) {
                console.error('Error parsing timestamp:', e);
              }
              if (messageType === 'ERROR') {
                addMessage(message, MessageType.ERROR, timeS);
              }
              else if (messageType === 'WARNING') {
                addMessage(message, MessageType.WARNING, timeS);
              }
              else if (messageType === 'INFO') {
                addMessage(message, MessageType.INFO, timeS);
              }
              else if (messageType === 'SUCCESS') {
                addMessage(message, MessageType.SUCCESS, timeS);
              }
              else if (messageType === 'DEBUG') {
                addMessage(message, MessageType.COMMAND, timeS);
              }
              else if (messageType === 'COMMAND') {
                addMessage(message, MessageType.COMMAND, timeS);
              }
              else if (messageType === 'URL') {
                // make url clickable
                const urlRegex = /(https?:\/\/[^\s]+)/g;
                const urlMessage = message.replace(urlRegex, (url) => `<a href="${url}" target="_blank">${url}</a>`);
                addMessage(urlMessage, MessageType.URL, timeS);
              }
              else {
                if(!message) {
                  addMessage(msg, MessageType.INFO, timeS);
                }
              }
            }); 
          }
        } catch (err) {
          console.error(err);
          setIsStarted((prev) => ({ ...prev, inProgress: false, percentage: 0 }));
          addMessage(`Error checking status: ${err}`, MessageType.ERROR);
        }
      };

      const intervalId = setInterval(checkStatus, 3000);
      return () => clearInterval(intervalId);
    }
  }, [isStarted.inProgress, orgName, id, repoName, docBackendFnStatus]);

  // Helper to add new messages to the terminal
  const addMessage = (content: string, type: MessageType = MessageType.INFO, timeS: Date = new Date()) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: timeS,
      id: uuidv4()
    };
    
    setTerminalMessages(prev => {
      const updatedMessages = [...prev, newMessage];
      saveMessagesToLocalStorage(updatedMessages);
      return updatedMessages;
    });
  };

  // Helper to clear the terminal
  const initTerminalData = () => {
    setTerminalMessages([]);
    saveMessagesToLocalStorage([]);
  };
  
  useEffect(() => {
    exchangeRateApi()
      .then((data) => {
        setExchangeRateUSDToINR(data);
      })
      .catch((err) => {
        setExchangeRateUSDToINR(83);
        console.error('Unable to find exchange rate: ', err);
      });


      getPlanPrice()
      .then((data: PlanTypes) => {
        docModelPricingData["price_full_repo_8_march_2025"] = data["price_full_repo_8_march_2025"].amount +"";
        docModelPricingData["price_pro_monthly_8_march_2025"] = data["price_pro_monthly_8_march_2025"].amount +"";
              })
  }, []);

  // Toggle the terminal UI
  const handlePopupClick = () => {
    setIsTerminalOpen((prevState) => !prevState);
  };

  // Handle clearing terminal messages
  const handleClearTerminal = () => {
    initTerminalData();
  };

  // Modal button handlers
  const handleBuyPro = () => {
    window.open(`/profile/payments?accept_payment=${orgName}/${repoName}`, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
      const storedCurrency = localStorage.getItem('userCurrency');
      if (storedCurrency) {
        setCurrency(storedCurrency);
      } else {
        getLocationApi()
          .then((data) => {
            setCurrency(data.currency_code);
            localStorage.setItem('userCurrency', data.currency_code);
          })
          .catch((err) => {
            console.error('Unable to get location: ', err);
          });
      }
    }, []);

  const handleBuyFullRepo = () => {
    // loading screen
    setLoading(true);
    const priceID = "price_full_repo_26_feb_2024";
    const repoId = repoDetails.id.toString();
    if (currency === "INR") {
      cashfreeStandardCheckout(priceID, repoId)
    } else {
      paypalStandardCheckout(priceID, repoId)
    }
  };

  const handleTryFree = () => {
    // Set the localStorage flag to hide the documentation helper
    setPremiumModalVisible(false);
    startDocGeneration();
  };

  let maxFilesForFreeRepo = 3;
  if(repoDetails.planType === PlanType.FREE) {
    if(repoDetails.isPrivate) {
      maxFilesForFreeRepo = 3;
    }
    else {
      maxFilesForFreeRepo = 10;
    }
  }
  // Title changes if doc generation is in progress
  const cardTitle = isStarted.inProgress
    ? `${t('dashboard.generateDocStatus')}.....(${isStarted.percentage}%)`
    : `${t(`dashboard.${docType}DocBtn`)} ${additionalMessage}`;

  // New helper function for button label
  const getButtonLabel = () => {
    if (isStarted.inProgress) return "Generating...";
    
    switch(docType) {
      case 'docstrings': return "Generate Documentation";
      case 'api': return "Generate API Docs";
      case 'architecture': return "Generate Architecture";
      default: return "Generate";
    }
  };

  // Format the info message in a cleaner way
  const getLimitInfo = () => {
    if (!additionalMessage) return null;
    
    const isPublic = !repoDetails.isPrivate;
    const fileLimit = isPublic ? 10 : 3;
    
    return (
      <LimitInfo>
        <LimitIcon>
          <InfoCircleOutlined />
        </LimitIcon>
        <LimitContent>
          <LimitTitle strong>Free Plan Limit</LimitTitle>
          <LimitValue>
            You can document up to <Text strong>{fileLimit} files</Text> in this {isPublic ? 'public' : 'private'} repository.
          </LimitValue>
          {requiresPremiumAccess && (
            <LimitDescription type="secondary">
              Upgrade to Pro or buy a documentation package for full repository coverage.
            </LimitDescription>
          )}
        </LimitContent>
      </LimitInfo>
    );
  };

  // Function to terminate the documentation generation process
  const terminateDocGeneration = useCallback(async () => {
    // Add a message to terminal
    addMessage('Attempting to terminate documentation generation...', MessageType.WARNING);
    
    try {
      // Construct the termination URL by replacing "status" with "terminate"
      // This assumes your API structure follows the same pattern
      let url = `/v1/git/generate/repo/doc/terminate`;
      
      // If this is for API or architecture docs, adjust the URL accordingly
      if (docType === 'api') {
        url = `/v1/git/generate/api/doc/terminate`;
      } else if (docType === 'architecture') {
        url = `/v1/git/generate/arch/doc/terminate`;
      }
      
      // Use the same data structure as your status check
      const data = buildDocGenData(`${repoDetails.installationId}`, orgName || '', repoName || '');
      
      // Make the API call
      const response = await httpApi.post(url, { ...data });
      
      if (response.status === 200) {
        addMessage('Termination request sent successfully', MessageType.SUCCESS);
        // Update state to indicate process is no longer in progress
        setIsStarted(prev => ({ ...prev, inProgress: false }));
      } else {
        addMessage(`Failed to terminate process. Status: ${response.status}`, MessageType.ERROR);
      }
    } catch (error) {
      console.error('Error terminating doc generation:', error);
      addMessage(`Error terminating process: ${error}`, MessageType.ERROR);
    }
  }, [orgName, repoName, repoDetails.installationId, docType]);
  
  // Function to build data for API calls (assuming this exists in your current code)
  function buildDocGenData(accessKey: string, orgName: string, repoName: string) {
    return {
      repo_access_key: accessKey,
      git_repo: {
        repo_name: repoName,
        organization_name: orgName,
      },
      vendor: 'GITHUB',
    };
  }

  // Check if there's an ongoing job on component mount (for handling page refreshes)
  useEffect(() => {
    if (orgName && id && repoName) {
      // Check if there's a job in progress when component mounts
      docBackendFnStatus(orgName, id, repoName)
        .then((resp) => {
          // If there is an ongoing job, set the appropriate states
          if (resp.in_progress) {
            setIsTerminalOpen(true);
            setIsStarted({
              message: resp.message || '',
              inProgress: true,
              percentage: resp.percentage || 0,
            });
            
            // Load any existing messages from localStorage or initialize with a system message
            const existingMessages = terminalMessages.length > 1 
              ? terminalMessages 
              : [
                  {
                    content: `Restoring ${docType} Documentation Generator session...`,
                    type: MessageType.SYSTEM,
                    timestamp: new Date(),
                    id: uuidv4()
                  }
                ];
            
            // Add a message about restoring session after page refresh
            const resumeMessage = {
              content: `Documentation generation in progress (${resp.percentage}% complete). Session restored after page refresh.`,
              type: MessageType.INFO,
              timestamp: new Date(),
              id: uuidv4()
            };
            
            setTerminalMessages([...existingMessages, resumeMessage]);
            saveMessagesToLocalStorage([...existingMessages, resumeMessage]);
          }
        })
        .catch((err) => {
          console.error('Error checking job status on mount:', err);
        });
    }
  }, [orgName, id, repoName, docBackendFnStatus, docType]);

  return (
    <>
    <InfoSection>
      {additionalMessage && getLimitInfo()}
    </InfoSection>
    <EnhancedCard className={className}>
      
      <ButtonContainer align="center" gap={12}>
        <ActionButtonWrapper>
          <ActionButton
            type="primary"
            icon={isStarted.inProgress ? <LoadingOutlined spin /> : <ThunderboltOutlined />}
            onClick={triggerDocStringGen}
            disabled={isStarted.inProgress}
          >
            {getButtonLabel()}
          </ActionButton>
        </ActionButtonWrapper>
        
        {(terminalMessages.length > 1) && (
          <BaseTooltip 
            title={isTerminalOpen ? "Hide Terminal" : "Show Terminal"}
            placement="top"
            color={theme.primary6}
          >
            <SecondaryButton
              type="default"
              onClick={handlePopupClick}
              icon={isTerminalOpen ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            />
          </BaseTooltip>
        )}
      </ButtonContainer>
      
      {/* Progress visualization */}
      {isStarted.inProgress && (
        <ProgressContainer>
          <ProgressBarOuter>
            <ProgressBarInner percent={isStarted.percentage} />
          </ProgressBarOuter>
          <ProgressStatus>
            <Text type="secondary">
              <LoadingOutlined spin style={{ marginRight: 8 }} />
              {isStarted.message || 'Processing your codebase...'}
            </Text>
            <Text strong>{isStarted.percentage}%</Text>
          </ProgressStatus>
        </ProgressContainer>
      )}

      {/* Enhanced Terminal output */}
      {isTerminalOpen && (
        <TerminalWrapper>
          <CustomTerminal
            messages={terminalMessages}
            title={`${docType.charAt(0).toUpperCase() + docType.slice(1)} Documentation`}
            height="500px"
            onClear={handleClearTerminal}
            onTerminate={terminateDocGeneration}
            isProcessing={isStarted.inProgress}
            percentageCompleted={isStarted.percentage}
          />
        </TerminalWrapper>
      )}

      <StyledModal
        title="Pro Feature Required"
        visible={premiumModalVisible}
        onCancel={() => setPremiumModalVisible(false)}
        footer={ isLoading ? (
            <Loading />):( [
          <Button 
            key="pro" 
            type="primary" 
            onClick={handleBuyPro} 
            style={{ 
              fontSize: '0.95rem',
              fontWeight: 600,
              padding: '6px 16px',
              height: 'auto',
              boxShadow: '0 2px 0 rgba(0,0,0,0.045)'
            }}
          >
            Buy Pro ({getCurrencySymbol(currency)}{convertPrices(docModelPricingData["price_pro_monthly_8_march_2025"],currency, exchangeRateUSDToINR)})
          </Button>,
          <Button 
            key="fullrepo" 
            type="primary" 
            onClick={handleBuyFullRepo} 
            style={{ 
              fontSize: '0.95rem',
              fontWeight: 600,
              padding: '6px 16px',
              height: 'auto',
              background: '#4e9fe8',
              borderColor: '#137ddd'
            }}
          >
            Full Repo Doc({getCurrencySymbol(currency)}{convertPrices(docModelPricingData["price_full_repo_8_march_2025"],currency, exchangeRateUSDToINR)})
          </Button>,
          <Button 
            key="free" 
            type="dashed"  
            onClick={handleTryFree} 
            style={{ 
              fontSize: '0.8rem',
              padding: '6px 16px',
              height: 'auto'
            }}
          >
            Try Free ({maxFilesForFreeRepo} files)
          </Button>,
        ])}
      >
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <ExclamationCircleOutlined style={{ fontSize: '48px', color: '#faad14' }} />
        </div>
        <p style={{ marginBottom: '0', textAlign: 'left' }}>
          Your repository is on a <b>Free</b> plan.<br></br><br></br>You will be able to generate 'Code Documentation' for up to <b>3 files in Private</b> or <b>10 files in Public </b>Repo.<br/><br/>You can either pay for a <b>Pro</b> plan or generate documentation for the entire repository for a one-time fee of <b>{getCurrencySymbol(currency)}{convertPrices(docModelPricingData["price_full_repo_8_march_2025"] ,currency, exchangeRateUSDToINR)}</b>.<br/><br/>If you have any questions, please reach out to us from the "Chat" box in the bottom right corner.
        </p>
      </StyledModal>
    </EnhancedCard>
    </>
  );
};

export default DocumentationCard;
