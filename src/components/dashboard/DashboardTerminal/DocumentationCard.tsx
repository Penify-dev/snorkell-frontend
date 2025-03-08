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

const ProgressIndicator = styled.div<{ progress: number }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: ${({ progress }) => `
    linear-gradient(
      45deg,
      rgba(64, 153, 255, ${progress * 0.15}) 0%,
      rgba(96, 189, 255, ${progress * 0.1}) 100%
    )
  `};
  transition: background 0.3s ease;
  pointer-events: none;
  z-index: 0;
`;

const CardContent = styled.div`
  position: relative;
  z-index: 1;
`;

const ProgressBar = styled.div<{ progress: number }>`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(
    to right,
    rgba(64, 153, 255, 0.8) 0%,
    rgba(96, 189, 255, 0.8) ${props => props.progress}%,
    rgba(255, 255, 255, 0.1) ${props => props.progress}%
  );
  transition: all 0.3s ease;
`;

const ProgressOverlay = styled.div<{ progress: number }>`
  position: absolute;
  top: 0;
  left: 0;
  width: ${props => props.progress}%;
  height: 100%;
  background: linear-gradient(
    45deg,
    rgba(64, 153, 255, 0.1) 0%,
    rgba(96, 189, 255, 0.15) 100%
  );
  transition: width 0.3s ease-out;
  pointer-events: none;
`;

const ProgressLine = styled.div<{ progress: number }>`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: ${props => props.progress}%;
    height: 100%;
    background: linear-gradient(
      90deg,
      #4a90e2 0%,
      #60bdff 100%
    );
    transition: width 0.3s ease-out;
  }
`;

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

  /* Add a subtle pulsing animation when in progress */
  @keyframes pulse {
    0% { box-shadow: 8px 8px 20px rgba(0, 0, 0, 0.2), -8px -8px 20px rgba(255, 255, 255, 0.08); }
    50% { box-shadow: 12px 12px 30px rgba(0, 0, 0, 0.25), -12px -12px 30px rgba(255, 255, 255, 0.12); }
    100% { box-shadow: 8px 8px 20px rgba(0, 0, 0, 0.2), -8px -8px 20px rgba(255, 255, 255, 0.08); }
  }

  &[data-in-progress="true"] {
    animation: pulse 2s infinite ease-in-out;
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
    background: linear-gradient(145deg, #1f1f24, #18181d);
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 
      20px 20px 60px rgba(0, 0, 0, 0.8),
      -8px -8px 40px rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    margin: 20px;
    max-width: 90vw;
    width: auto !important;

    @media (min-width: 768px) {
      margin: 0 auto;
      width: 600px !important;
    }
  }

  .ant-modal-header {
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding: 16px;

    @media (min-width: 768px) {
      padding: 24px;
    }
  }
  
  .ant-modal-title {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.2rem;
    font-weight: 500;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);

    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  }

  .ant-modal-body {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    padding: 16px;
    background: linear-gradient(145deg, #1f1f24, #18181d);

    @media (min-width: 768px) {
      font-size: 1rem;
      padding: 24px;
    }

    b {
      color: rgba(255, 255, 255, 0.9);
    }
  }

  .ant-modal-footer {
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding: 12px 16px;
    background: linear-gradient(145deg, #1a1a1f, #15151a);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    @media (min-width: 768px) {
      flex-direction: row;
      justify-content: center;
      padding: 16px 24px;
      gap: 12px;
    }
  }

  .ant-btn {
    width: 100%;
    margin: 0;
    padding: 8px 16px;
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    border: 1px solid rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    position: relative;
    overflow: hidden;
    
    /* Neumorphic convex effect */
    background: linear-gradient(
      225deg,
      rgba(45, 45, 55, 1) 0%,
      rgba(35, 35, 45, 1) 100%
    );
    box-shadow:
      6px 6px 12px rgba(0, 0, 0, 0.5),
      -2px -2px 6px rgba(255, 255, 255, 0.05),
      inset -2px -2px 6px rgba(255, 255, 255, 0.05),
      inset 2px 2px 6px rgba(0, 0, 0, 0.3);
    
    /* Add subtle top highlight for more depth */
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.1),
        transparent
      );
    }

    @media (min-width: 768px) {
      width: auto;
      min-width: 120px;
    }

    &:hover {
      transform: translateY(-2px);
      background: linear-gradient(
        225deg,
        rgba(50, 50, 60, 1) 0%,
        rgba(40, 40, 50, 1) 100%
      );
      box-shadow:
        8px 8px 16px rgba(0, 0, 0, 0.6),
        -3px -3px 8px rgba(255, 255, 255, 0.08),
        inset -2px -2px 6px rgba(255, 255, 255, 0.08),
        inset 2px 2px 6px rgba(0, 0, 0, 0.4);
    }

    &:active {
      transform: translateY(1px);
      box-shadow:
        4px 4px 8px rgba(0, 0, 0, 0.4),
        -1px -1px 4px rgba(255, 255, 255, 0.03),
        inset -1px -1px 4px rgba(255, 255, 255, 0.03),
        inset 1px 1px 4px rgba(0, 0, 0, 0.2);
    }

    &.ant-btn-primary {
      background: linear-gradient(
        225deg,
        rgba(74, 144, 226, 1) 0%,
        rgba(58, 123, 199, 1) 100%
      );
      border: none;

      &:hover {
        background: linear-gradient(
          225deg,
          rgba(90, 158, 232, 1) 0%,
          rgba(65, 133, 209, 1) 100%
        );
      }

      &:active {
        background: linear-gradient(
          225deg,
          rgba(58, 123, 199, 1) 0%,
          rgba(74, 144, 226, 1) 100%
        );
      }
    }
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
      <ProgressOverlay progress={isStarted.percentage} />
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
          <Button key="pro" type="primary" onClick={handleBuyPro} style={{ fontSize: '0.85rem' }}>
            Buy Pro(25$)
          </Button>,
          <Button key="fullrepo" type="primary" onClick={handleBuyFullRepo} style={{ fontSize: '0.85rem' }}>
            Document Full Repo ({getCurrencySymbol(currency)}{convertPrices("1",currency, exchangeRateUSDToINR)})
          </Button>,
          <Button key="free" onClick={handleTryFree} style={{ fontSize: '0.85rem' }} >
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
