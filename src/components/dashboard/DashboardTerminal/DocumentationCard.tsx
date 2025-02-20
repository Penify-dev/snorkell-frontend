import React, { useState, useEffect, useCallback } from 'react';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  LoadingOutlined,
  PoweroffOutlined,
  ExclamationCircleOutlined,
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
import { color } from 'echarts';

interface DocumentationCardProps {
  title: string;
  docType: string;
  repoDetails: GitAppUsageType;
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

export const StyledBaseCard = styled(BaseCard)`
  background: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.02) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
  border-radius: 16px;
  border: none;
  overflow: hidden;
  position: relative;

  /* Smooth hover animation for a “lifting” effect */
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  /* The core “neumorphic” shadows: one darker, one lighter */
  box-shadow:
    8px 8px 20px rgba(0, 0, 0, 0.2),
    -8px -8px 20px rgba(255, 255, 255, 0.08);

  &:hover {
    transform: translateY(-3px);
    box-shadow:
      12px 12px 30px rgba(0, 0, 0, 0.25),
      -12px -12px 30px rgba(255, 255, 255, 0.12);
  }

  /* Style the card body to match the neomorphic theme */
  .ant-card-body {
    padding: 1.25rem;
    background-color: transparent;

    @media only screen and (${media('sm')}) {
      padding: 1.5rem;
    }

    @media only screen and (${media('md')}) {
      padding: 1.75rem;
    }

    @media only screen and (${media('xl')}) {
      padding: 2.25rem;
    }
    /* Text color adjustment */
  .ant-typography {
    color: rgba(255, 255, 255, 0.85);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  /* Button styling within card */
  .ant-btn {
    backdrop-filter: blur(5px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow:
      4px 4px 8px rgba(0, 0, 0, 0.4),
      -2px -2px 6px rgba(255, 255, 255, 0.05);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow:
        6px 6px 12px rgba(0, 0, 0, 0.5),
        -3px -3px 8px rgba(255, 255, 255, 0.07);
    }
  }
  }
`;
/**
 * Styled Modal for a clean “premium” feel:
 * - Gradient header
 * - White body with subtle text
 * - Centered icon and text
 * - Button row in footer
 */
const StyledModal = styled(Modal)`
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
  }

  /* Button styling */
  .ant-modal-footer button {
    border-radius: 6px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const DocumentationCard: React.FC<DocumentationCardProps> = ({
  title,
  docType,
  repoDetails,
  docBackendFn,
  docBackendFnStatus,
  className,
  requiresPremiumAccess,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { notification } = useFeedback();
  const { repoName, orgName } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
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
    console.log('triggerDocStringGen', requiresPremiumAccess);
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
    : t(`dashboard.${docType}DocBtn`);

  return (
    <StyledBaseCard className={className}>
      <Flex align="center" justify="space-between" wrap="wrap" gap={16}>
        <Text style={{color: "white"}}>{cardTitle}</Text>
        <Flex align="center" justify="flex-end" wrap="wrap" gap={16}>
          <BaseTooltip placement="topRight" title={t(`dashboard.${docType}DocBtn`)} color={theme.primary6}>
            <BaseButton
              type="primary"
              icon={isStarted.inProgress ? <LoadingOutlined /> : <PoweroffOutlined />}
              onClick={triggerDocStringGen}
              disabled={isStarted.inProgress}
            />
          </BaseTooltip>
          <BaseTooltip placement="topRight" title={t('dashboard.toggleTerminal')} color={theme.primary6}>
            <BaseButton
              type="default"
              onClick={handlePopupClick}
              icon={isTerminalOpen ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            />
          </BaseTooltip>
        </Flex>
      </Flex>

      {/* Terminal output */}
      {isTerminalOpen && (
        <div style={{ marginTop: '1rem' }}>
          <Terminal name={t('common.generatedLogs')} colorMode={ColorMode.Dark} height="400px">
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </div>
      )}

      {/* Premium required modal */}
      <StyledModal
        title="Pro Feature Required"
        visible={premiumModalVisible}
        onCancel={() => setPremiumModalVisible(false)}
        footer={[
          <Button key="pro" type="primary" onClick={handleBuyPro} style={{ fontSize: '0.9rem' }}>
            Buy Pro
          </Button>,
          <Button key="fullrepo" type="primary" onClick={handleBuyFullRepo} style={{ fontSize: '0.9rem' }}>
            Document Full Repo ({getCurrencySymbol(currency)}{convertPrices("1",currency, exchangeRateUSDToINR)})
          </Button>,
          <Button key="free" onClick={handleTryFree} style={{ fontSize: '0.9rem' }} >
            Try Free({maxFilesForFreeRepo} files)
          </Button>,
        ]}
      >
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <ExclamationCircleOutlined style={{ fontSize: '48px', color: '#faad14' }} />
        </div>
        <p style={{ marginBottom: '0', textAlign: 'left' }}>
          Your repository is on a <b>Free</b> plan.<br></br><br></br>You will be able to generate Documentation for up to <b>3 files in Private</b> or <b>10 files in Public </b>Repo.<br/><br/>Upgrade to unlock advanced features, or choose an alternative option:
        </p>
      </StyledModal>
    </StyledBaseCard>
  );
};

export default DocumentationCard;
