import React, { useState, useEffect, useCallback } from 'react';
import { EyeInvisibleOutlined, EyeOutlined, LoadingOutlined, PoweroffOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex } from 'antd';
import Text from 'antd/es/typography/Text';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { useParams, useSearchParams } from 'react-router-dom';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';
import { DocGenReponse } from '@app/api/docgen.api';

interface DocumentationCardProps {
  title: string;
  docType: string;
  docBackendFn: (
    org_name: string,
    installation_id: number,
    repo_name: string,
  ) => Promise<{ message: string; in_progress: boolean }>;
  docBackendFnStatus: (org_name: string, installation_id: number, repo_name: string) => Promise<DocGenReponse>;
  className?: string;
}

const StyledBaseCard = styled(BaseCard)`
  .ant-card-body {
    padding: 1.25rem;

    @media only screen and (${media('sm')}) {
      padding: 1.5rem;
    }

    @media only screen and (${media('md')}) {
      padding: 1.75rem;
    }

    @media only screen and (${media('xl')}) {
      padding: 2.25rem;
    }
  }
`;

const DocumentationCard: React.FC<DocumentationCardProps> = ({ title, docType, docBackendFn, docBackendFnStatus, className }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { notification } = useFeedback();
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();
  const id: number = parseInt(params.get('id') as string);
  const [terminalData, setTerminalData] = useState<string[]>([]);
  const [isStarted, setIsStarted] = useState({ message: '', inProgress: false, percentage: 0 });
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const storedLogs = localStorage.getItem(`terminalLogs-${orgName}/${repoName}-${docType}`) || '[]';
    setTerminalData(storedLogs ? JSON.parse(storedLogs) : [`Welcome to ${docType} Documentation Generator`]);
  }, [orgName, repoName, docType]);

  const triggerDocStringGen = useCallback(() => {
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
  }, [id, notification, orgName, repoName]);

  useEffect(() => {
    if (isStarted.inProgress) {
      const checkStatus = async () => {
        try {
          const resp = await docBackendFnStatus(orgName || '', id, repoName || '');
          if (resp.message === 'COMPLETE') {
            setIsStarted((prev) => ({ ...prev, inProgress: false, percentage: 100 }));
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
  }, [isStarted.inProgress, orgName, id, repoName]);

  const updateTerminalData = (newMessages: string[]) => {
    setTerminalData((prev) => {
      const updatedLogs = [...prev, ...newMessages];
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}-${docType}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  const initTerminalData = () => {
    setTerminalData(() => {
      const updatedLogs: string[] = [];
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}-${docType}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  const handlePopupClick = () => {
    setIsTerminalOpen((prevState) => !prevState);
  };

  const cardTitle = isStarted.inProgress ? t('dashboard.generateDocStatus') + '.....' + `(${isStarted.percentage}%)` : t(`dashboard.${docType}DocBtn`);

  return (
    <StyledBaseCard className={className}>
      <Flex align="center" justify="space-between" wrap="wrap" gap={16}>
        <Text>{cardTitle}</Text>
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
      {isTerminalOpen && (
        <div style={{ marginTop: '1rem' }}>
          <Terminal name={t('common.generatedLogs')} colorMode={ColorMode.Dark} height="400px">
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </div>
      )}
    </StyledBaseCard>
  );
};

export default DocumentationCard;
