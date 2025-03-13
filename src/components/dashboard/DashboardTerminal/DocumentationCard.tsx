import React, { useState, useEffect, useCallback } from 'react';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  LoadingOutlined,
  RocketOutlined,
  ExclamationCircleOutlined,
  CodeOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex } from 'antd';
import Text from 'antd/es/typography/Text';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { getCurrencySymbol, media } from '@app/utils/utils';
import { DocGenReponse } from '@app/api/docgen.api';
import { Modal, Button } from 'antd';
import { exchangeRateApi, getLocationApi, GitAppUsageType, PlanType } from '@app/api/analytics.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';
import { cashfreeStandardCheckout } from '@app/api/cashfree.api';
import { convertPrices } from '@app/utils/utils';
import { getPlanPrice, PlanTypes } from '@app/api/payment.api';
import { Loading } from '@app/components/common/Loading/Loading';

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

const EnhancedCard = styled(BaseCard)`
  border-radius: 8px;
  border: 1px solid #f0f0f0;
  overflow: hidden;
  transition: all 0.3s ease;
  
  .ant-card-body {
    padding: 1.25rem;
  }
`;

const ActionButton = styled(BaseButton)`
  min-width: 120px;
  height: 38px;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
  transition: all 0.2s;
  
  &.ant-btn-primary {
    background: #1890ff;
    border: none;
    box-shadow: 0 2px 6px rgba(24, 144, 255, 0.25);
    
    &:hover {
      background: #40a9ff;
      box-shadow: 0 4px 8px rgba(24, 144, 255, 0.3);
      transform: translateY(-1px);
    }
  }
`;

const ProgressWrapper = styled.div`
  margin-top: 16px;
  background: #f9f9f9;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #f0f0f0;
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
  color: rgba(0, 0, 0, 0.65);
`;

const StyledModal = styled(Modal)`
  width: auto !important;
  max-width: 600px;
  
  .ant-modal-content {
    border-radius: 12px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }

  /* Header with gradient background */
  .ant-modal-header {
    background: linear-gradient(45deg, #4a90e2, #5ac8fa);
    border-bottom: none;
    padding: 24px;
  }

  .ant-modal-title {
    color: #fff;
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
  }

  /* Close icon in the header */
  .ant-modal-close-x {
    line-height: 1;
    color: #fff;
    font-size: 16px;
  }

  /* Body styling */
  .ant-modal-body {
    color: #444;
    font-size: 1rem;
    padding: 24px;
    text-align: center;
  }

  /* Footer with button layout */
  .ant-modal-footer {
    border-top: none;
    padding: 16px 24px;
    background: #fafafa;
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* Button styling */
  .ant-modal-footer button {
    border-radius: 6px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 8px;
  }
  
  @media (max-width: 576px) {
    max-width: 95%;
    
    .ant-modal-footer {
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }
  }
`;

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
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Controls the “premium required” modal
  const [premiumModalVisible, setPremiumModalVisible] = useState(false);
  const [currency, setCurrency] = useState('USD');

  // Load any existing logs from localStorage
  useEffect(() => {
    const storedLogs = localStorage.getItem(`terminalLogs-${orgName}/${repoName}-${docType}`) || '[]';
    setTerminalData(storedLogs ? JSON.parse(storedLogs) : [`Welcome to ${docType} Documentation Generator`]);
  }, [orgName, repoName, docType]);

  // The actual doc generation call
  const startDocGeneration = () => {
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

  const getButtonLabel = () => {
    if (isStarted.inProgress) return "Generating...";
    
    switch(docType) {
      case 'docstrings': return "Generate Documentation";
      case 'api': return "Generate API Docs";
      case 'architecture': return "Generate Architecture";
      default: return "Generate";
    }
  };

  return (
    <EnhancedCard className={className}>
      <Flex align="center" justify="space-between" wrap="wrap" gap={16}>
        <Flex align="center" gap={12}>
          <div>
            <Text strong style={{ fontSize: 15 }}>{title}</Text>
            {additionalMessage && (
              <Text type="secondary" style={{ display: 'block', fontSize: 13, marginTop: 4 }}>
                {additionalMessage}
              </Text>
            )}
          </div>
        </Flex>
        
        <Flex align="center" justify="flex-end" wrap="wrap" gap={12}>
          <ActionButton
            type="primary"
            icon={isStarted.inProgress ? <LoadingOutlined /> : <RocketOutlined />}
            onClick={triggerDocStringGen}
            disabled={isStarted.inProgress}
          >
            {getButtonLabel()}
          </ActionButton>
          
          {(terminalData.length > 1) && (
            <BaseTooltip placement="top" title={isTerminalOpen ? "Hide logs" : "Show logs"}>
              <BaseButton
                type="default"
                onClick={handlePopupClick}
                icon={isTerminalOpen ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              />
            </BaseTooltip>
          )}
        </Flex>
      </Flex>

      {isStarted.inProgress && (
        <ProgressWrapper>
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
        </ProgressWrapper>
      )}

      {/* Terminal output */}
      {isTerminalOpen && (
        <div style={{ marginTop: '1rem' }}>
          <Terminal 
            name="Documentation Generation Logs" 
            colorMode={ColorMode.Dark} 
            height="350px"
            style={{ borderRadius: '6px', overflow: 'hidden' }}
          >
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </div>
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
