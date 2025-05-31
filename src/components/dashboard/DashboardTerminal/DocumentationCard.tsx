import React, { useState, useEffect, useCallback } from 'react';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  LoadingOutlined,
  ThunderboltOutlined,
  InfoCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex, Badge } from 'antd';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { useSearchParams } from 'react-router-dom';
import { getCurrencySymbol } from '@app/utils/utils';
import { ArchDocConfig, DocStyleGuide, getDocGenStatus, getLanguage, LanguageStyleGuide, terminateJob, triggerDocGen } from '@app/api/docgen.api';
import { Button } from 'antd';
import { GitAppUsageType, PlanType } from '@app/api/git.api';
import { exchangeRateApi, getLocationApi } from '@app/api/analytics.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';
import { cashfreeStandardCheckout } from '@app/api/cashfree.api';
import { convertPrices } from '@app/utils/utils';
import { getPlanPrice, PlanTypes } from '@app/api/payment.api';
import { Loading } from '@app/components/common/Loading/Loading';
import { StyledModal } from './DocumentationCard.style';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import CustomTerminal, { MessageType, TerminalMessage } from './CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import DocstringStyleModal from './DocstringStyleModal';
import ArchConfigModal from './ArchConfigModal';
import { checkAzurePAT } from '@app/api/azure.api';
import AzurePATModal from '../AzurePATModal/AzurePATModal';

const { Text } = Typography;

// Enhanced styled components for better visual appeal
const EnhancedCard = styled(BaseCard)`
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: none;
  padding-bottom: 15px;
  position: relative;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  border-radius: 12px;
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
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
  className?: string;
  // Indicates that the user must be premium or buy doc generation
  requiresPremiumAccess?: boolean;
  tutorialCard?: JSX.Element;
}

const docModelPricingData = {
  "price_full_repo_8_march_2025": "0",
  "price_pro_monthly_8_march_2025": "0",
}

const DocumentationCard: React.FC<DocumentationCardProps> = ({
  docType,
  repoDetails,
  className,
  requiresPremiumAccess,
  additionalMessage = '',
  tutorialCard = null,
}) => {
  const theme = useTheme();
  const { notification } = useFeedback();
  const { repoName, organizationName: orgName, vendor } = repoDetails;
  const [params] = useSearchParams();
  const [isLoading, setLoading] = useState(false);
  const id: number = parseInt(params.get('id') as string);
  const [exchangeRateUSDToINR, setExchangeRateUSDToINR] = useState(83);

  // Terminal and progress states
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isStarted, setIsStarted] = useState({ message: '', inProgress: false, percentage: 0 });
  const [lroJobId, setLroJobId] = useState('');
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);

  // Controls the "premium required" modal
  const [premiumModalVisible, setPremiumModalVisible] = useState(false);
  const [currency, setCurrency] = useState('USD');
  
  // Controls the Azure PAT modal
  const [azurePATModalVisible, setAzurePATModalVisible] = useState(false);
  const [isPATValidationPending, setPATValidationPending] = useState(false);

  const analysisDashboardHelperKey = `hideAnalysisDashboardHelper.docgen.${repoName}.${orgName}`;
  const analysisDashboardHelperValue = localStorage.getItem(analysisDashboardHelperKey);
  
  const [docstringModalVisible, setDocstringModalVisible] = useState(false);
  const [archConfigModalVisible, setArchConfigModalVisible] = useState(false);
  const [repoLanguages, setRepoLanguages] = useState<LanguageStyleGuide[]>([]);
  const [isLoadingLanguages, setIsLoadingLanguages] = useState(false);

  // Load any existing logs from localStorage
  useEffect(() => {
    const storageKey = `terminalMessages-${orgName}/${repoName}-${docType}`;
    const storedMessages = localStorage.getItem(storageKey);
    
    if (storedMessages) {
      try {
        const parsedMessages = JSON.parse(storedMessages);
        setTerminalMessages(parsedMessages);
        const lastMessage = parsedMessages[parsedMessages.length - 1];
        if (lastMessage) {
          // for backward compatibility
          if(lastMessage.content.startsWith("Welcome to")) {
            return;
          }
          setIsStarted({ message: lastMessage.content, inProgress: ![MessageType.TERMINATED, MessageType.FAILED, MessageType.COMPLETE, MessageType.START].includes(lastMessage.type), percentage: lastMessage.percentage || 0 });
          setLroJobId(lastMessage.lroJobId || '');
        }
        
      } catch (e) {
        console.error('Failed to parse stored terminal messages', e);
      }
    }
    
    const shouldShowTerminal = !(analysisDashboardHelperValue === null);
    setIsTerminalOpen(shouldShowTerminal);
  }, [orgName, repoName, docType, analysisDashboardHelperValue]);


  // Helper to add new messages to the terminal
  const addMessage = (content: string, type: MessageType = MessageType.INFO, timeS: Date = new Date()) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: timeS,
      id: uuidv4(),
      lroJobId: lroJobId,
      percentageCompleted: isStarted.percentage,
    };
    
    setTerminalMessages(prev => {
      const updatedMessages = [...prev, newMessage];
      return updatedMessages;
    });
  };

  // Helper to clear the terminal
  const initTerminalData = () => {
    setTerminalMessages([]);
  };
  
  // fetchRepositoryLanguages function removed to fix circular dependency

  // Actually starts the documentation generation process
  const proceedWithDocGeneration = useCallback((styleGuide?: DocStyleGuide, archConfig?: ArchDocConfig) => {
    // Set the localStorage flag to hide the documentation helper
    localStorage.setItem(analysisDashboardHelperKey, 'true');
    
    initTerminalData();
    setIsStarted({ message: '', inProgress: true, percentage: 0 });
    
    addMessage('Starting documentation generation...', MessageType.SYSTEM);
    addMessage(`Repository: ${orgName}/${repoName}`, MessageType.INFO);
    addMessage(`Documentation type: ${docType}`, MessageType.INFO);
    
    // If styleGuide is provided, add info about selected styles
    if (styleGuide && Object.keys(styleGuide.language).length > 0) {
      addMessage('Using custom docstring styles:', MessageType.INFO);
      Object.entries(styleGuide.language).forEach(([lang, config]) => {
        addMessage(`  ${lang}: ${config.docstringStyle} (max length: ${config.maxDocStringLength})`, MessageType.INFO);
      });
    }
    
    addMessage('Initializing...', MessageType.COMMAND);
    
    triggerDocGen(orgName, repoName, vendor,  docType, styleGuide, archConfig)
      .then((response) => {
        notification.success({ message: response.message });
        
        setLroJobId(response.lroJobId);
        setIsTerminalOpen(true);
        
        setIsStarted({ message: '', inProgress: true, percentage: 0 });
        // Hide loading overlay once generation starts
        setLoading(false);
      })
      .catch((err) => {
        notification.error({ message: err });
        setIsStarted({ message: '', inProgress: false, percentage: 0 });
        setLroJobId('');
        addMessage(`Error: ${err}`, MessageType.ERROR);
        // Hide loading overlay on error
        setLoading(false);
      });
  }, [orgName, repoName, vendor, docType, analysisDashboardHelperKey, notification, addMessage]);

  // The actual doc generation call
  const startDocGeneration = useCallback(() => {
    // For 'repo' docType, show the docstring style modal first
    if (docType === 'repo') {
      setLoading(true);
      
      // Directly use getLanguage instead of fetchRepositoryLanguages to avoid circular dependency
      getLanguage(orgName, repoName, vendor)
        .then((languages) => {
          setRepoLanguages(languages);
          setLoading(false);
          setDocstringModalVisible(true);
        })
        .catch((error) => {
          console.error('Failed to fetch repository languages:', error);
          notification.error({ message: 'Failed to fetch repository languages' });
          setLoading(false);
        });
    } else if (docType === 'arch') {
      // For 'arch' docType, show the architecture config modal
      setArchConfigModalVisible(true);
    }
     else {
      // For other docTypes, proceed directly with generation
      proceedWithDocGeneration();
    }
  }, [docType, orgName, repoName, vendor, notification, setLoading, setRepoLanguages, setDocstringModalVisible, setArchConfigModalVisible, proceedWithDocGeneration]);

  // Handle user click for doc generation
  const triggerDocStringGen = useCallback(() => {
    // Show loading state when button is clicked
    console.log('Starting doc generation...');
    
    if (requiresPremiumAccess) {
      console.log('Starting doc generation... 1');
      setPremiumModalVisible(true);
    } else {
      // Check if this is an Azure DevOps repository
      if (vendor === 'AZUREDEVOPS') {
        console.log('Azure DevOps repository detected, checking PAT validity...');
        setLoading(true);
        setPATValidationPending(true);
        
        // Check if the Azure DevOps PAT is valid
        checkAzurePAT(orgName)
          .then(() => {
            console.log('Azure PAT is valid, proceeding with doc generation');
            setPATValidationPending(false);
            startDocGeneration();
            
          })
          .catch(() => {
            console.log('Azure PAT is missing or invalid, showing PAT modal');
            setLoading(false);
            setAzurePATModalVisible(true);
          });
      } else {
        console.log('Starting doc generation... 2');
        setLoading(true);
        startDocGeneration();
      }
    }
  }, [requiresPremiumAccess, startDocGeneration, vendor, notification, setLoading, setAzurePATModalVisible, setPATValidationPending]);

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
    window.open(`/profile/upgrade-plan?accept_payment=${orgName}/${repoName}`, '_blank', 'noopener,noreferrer');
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
  // New helper function for button label
  const getButtonLabel = () => {
    if (isStarted.inProgress) return "Generating...";
    
    switch(docType) {
      case 'repo': return "Generate Code Docs";
      case 'api': return "Generate API Docs";
      case 'arch': return "Generate Architecture Docs";
      default: return "Generate";
    }
  };

  const handleStatusUpdate = (percentage: number ) => {
      
      if (percentage >= 100) {
        setIsStarted({ message: 'Documentation generation complete!', inProgress: false, percentage: 100 });
      }
  }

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

  // Handle docstring style selection

  // Handle docstring style selection
  const handleDocstringStyleConfirm = (styleGuide: DocStyleGuide) => {
    setDocstringModalVisible(false);
    
    // Proceed with doc generation with the selected style guide
    proceedWithDocGeneration(styleGuide);
  };

  // Handle arch config selection
  const handleArchConfigConfirm = (archConfig: ArchDocConfig) => {
    setArchConfigModalVisible(false);
    
    // Proceed with doc generation with the selected architecture configuration
    proceedWithDocGeneration(undefined, archConfig);
  };

  // Handle modal cancellation
  const handleDocstringModalCancel = () => {
    setDocstringModalVisible(false);
    setLoading(false);
  };

  // Handle arch config modal cancellation
  const handleArchConfigModalCancel = () => {
    setArchConfigModalVisible(false);
    setLoading(false);
  };

  // Handle the PAT modal submission
  const handlePATSubmitSuccess = useCallback(() => {
    setAzurePATModalVisible(false);
    setLoading(true);
    setPATValidationPending(false);
    startDocGeneration();
  }, [startDocGeneration]);

  // Handle PAT modal cancellation
  const handlePATModalCancel = useCallback(() => {
    setAzurePATModalVisible(false);
    setPATValidationPending(false);
    setLoading(false); // Also reset the main loading state
  }, []);

  return (
    <>
    <InfoSection>
      {additionalMessage && getLimitInfo()}
    </InfoSection>
    <EnhancedCard className={className}>
      {isLoading && (
        <LoadingOverlay>
          <LoadingOutlined style={{ fontSize: '48px', color: '#1890ff' }} spin />
        </LoadingOverlay>
      )}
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


      {/* Enhanced Terminal output */}
      {isTerminalOpen && (
        <TerminalWrapper>
          <CustomTerminal
            messages={terminalMessages}
            title={`${docType.charAt(0).toUpperCase() + docType.slice(1)} Documentation`}
            height="500px"
            onClear={handleClearTerminal}
            onTerminate={terminateJob}
            isProcessing={isStarted.inProgress}
            percentageCompleted={isStarted.percentage}
            terminalKey={docType}
            jobId={lroJobId}
            orgName={orgName}
            repoName={repoName}
            vendor={repoDetails.vendor}
            statusCheckFn={getDocGenStatus}
            onStatusUpdate={handleStatusUpdate}
          />
        </TerminalWrapper>
      )}
      {
        !isTerminalOpen && tutorialCard
      }

      {/* Docstring style configuration modal */}
      <DocstringStyleModal
        visible={docstringModalVisible}
        onCancel={handleDocstringModalCancel}
        onConfirm={handleDocstringStyleConfirm}
        repoLanguages={repoLanguages}
        loading={isLoadingLanguages}
      />

      <StyledModal
        title="Pro Feature Required"
        visible={premiumModalVisible}
        onCancel={() => setPremiumModalVisible(false)}
        footer={ ( [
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
          Your repository is on a <b>Free</b> plan.<br></br><br></br>You will be able to generate &apos;Code Documentation&apos; for up to <b>3 files in Private</b> or <b>10 files in Public </b>Repo.<br/><br/>You can either pay for a <b>Pro</b> plan or generate documentation for the entire repository for a one-time fee of <b>{getCurrencySymbol(currency)}{convertPrices(docModelPricingData["price_full_repo_8_march_2025"] ,currency, exchangeRateUSDToINR)}</b>.<br/><br/>If you have any questions, please reach out to us from the &quot;Chat&quot; box in the bottom right corner.
        </p>
      </StyledModal>

      {/* Docstring Style Modal */}
      <DocstringStyleModal
        visible={docstringModalVisible}
        onCancel={handleDocstringModalCancel}
        onConfirm={handleDocstringStyleConfirm}
        repoLanguages={repoLanguages}
        loading={isLoadingLanguages}
      />

      {/* Architecture Config Modal */}
      <ArchConfigModal
        visible={archConfigModalVisible}
        onCancel={handleArchConfigModalCancel}
        onConfirm={handleArchConfigConfirm}
        loading={isLoading}
        isPrivate={repoDetails.isPrivate}
      />
      
      {/* Azure DevOps PAT Modal */}
      <AzurePATModal
        visible={azurePATModalVisible}
        onCancel={handlePATModalCancel}
        onPATSubmit={handlePATSubmitSuccess}
        loading={isPATValidationPending}
      />
    </EnhancedCard>
    </>
  );
};

export default DocumentationCard;
