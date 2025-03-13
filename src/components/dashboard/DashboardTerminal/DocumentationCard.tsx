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
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getCurrencySymbol, media } from '@app/utils/utils';
import { DocGenReponse } from '@app/api/docgen.api';
import { Button } from 'antd';
import { exchangeRateApi, getLocationApi, GitAppUsageType, PlanType } from '@app/api/analytics.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';
import { cashfreeStandardCheckout } from '@app/api/cashfree.api';
import { convertPrices } from '@app/utils/utils';
import { getPlanPrice, PlanTypes } from '@app/api/payment.api';
import { Loading } from '@app/components/common/Loading/Loading';
import { StyledBaseCard, StyledModal } from './DocumentationCard.style';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';

const { Text } = Typography;

// Enhanced styled components for better visual appeal
const EnhancedCard = styled(BaseCard)`
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: none;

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
  background-color: #F8FAFF;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid #E5EDFF;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  width: 100%;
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
  margin-top: 20px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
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
  const [terminalData, setTerminalData] = useState<string[]>([]);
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
    const storedLogs = localStorage.getItem(`terminalLogs-${orgName}/${repoName}-${docType}`) || '[]';
    setTerminalData(storedLogs ? JSON.parse(storedLogs) : [`Welcome to ${docType} Documentation Generator`]);
    const shouldShowTerminal = !(analysisDashboardHelperValue === null);
    setIsTerminalOpen(shouldShowTerminal);
  }, [orgName, repoName, docType]);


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
        
        updateTerminalData(['Started....']);
        setIsStarted({ message: '', inProgress: true, percentage: 0 });
      })
      .catch((err) => {
        notification.error({ message: err });
        setIsStarted({ message: '', inProgress: false, percentage: 0 });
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
            updateTerminalData(['Documentation generation complete!']);
          } else {
            setIsStarted((prev) => ({ ...prev, message: resp.message, percentage: resp.percentage }));
            updateTerminalData([`$ ${resp.message}`]);
          }
        } catch (err) {
          console.error(err);
          setIsStarted((prev) => ({ ...prev, inProgress: false, percentage: 0 }));
        }
      };

      const intervalId = setInterval(checkStatus, 3000);
      return () => clearInterval(intervalId);
    }
  }, [isStarted.inProgress, orgName, id, repoName, docBackendFnStatus]);

  // Helper to append new lines to the terminal
  const updateTerminalData = (newMessages: string[]) => {
    setTerminalData((prev) => {
      const updatedLogs = [...prev, ...newMessages];
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}-${docType}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  // Helper to clear the terminal
  const initTerminalData = () => {
    setTerminalData(() => {
      const updatedLogs: string[] = [];
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}-${docType}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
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
  if(repoDetails.plan_type === PlanType.FREE) {
    if(repoDetails.is_private) {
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
    
    const isPublic = !repoDetails.is_private;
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

  return (
    <EnhancedCard className={className}>
      <CardHeader>
        <InfoSection>
          {additionalMessage && getLimitInfo()}
        </InfoSection>
        
        <Flex align="center" gap={12}>
          <ActionButton
            type="primary"
            icon={isStarted.inProgress ? <LoadingOutlined spin /> : <ThunderboltOutlined />}
            onClick={triggerDocStringGen}
            disabled={isStarted.inProgress}
          >
            {getButtonLabel()}
          </ActionButton>
          
          {(terminalData.length > 1) && (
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
        </Flex>
      </CardHeader>
      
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

      {/* Terminal output with enhanced styling */}
      {isTerminalOpen && (
        <TerminalWrapper>
          <Terminal 
            name="Documentation Generation Logs" 
            colorMode={ColorMode.Dark} 
            height="350px"
          >
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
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
  );
};

export default DocumentationCard;
