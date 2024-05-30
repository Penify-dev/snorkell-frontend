import React, { useState, useEffect, useCallback } from 'react';
import { EyeInvisibleOutlined, EyeOutlined, LoadingOutlined, PoweroffOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { Card, Flex } from 'antd';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { useParams, useSearchParams } from 'react-router-dom';

interface DocumentationCardProps {
  title: string;
  docType: string;
  docBackendFn: (org_name: string, installation_id: number, repo_name: string) => Promise<{ message: string; in_progress: boolean }>;
  docBackendFnStatus: (org_name: string, installation_id: number, repo_name: string) => Promise<string>;
}

const DocumentationCard: React.FC<DocumentationCardProps> = ({ title, docType, docBackendFn, docBackendFnStatus }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { notification } = useFeedback();
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();
  const id: number = parseInt(params.get('id') as string);
  const [terminalData, setTerminalData] = useState<string[]>([]);
  const [isStarted, setIsStarted] = useState({ message: '', inProgress: false });
  const [isFlexVisible, setIsFlexVisible] = useState(false);

  useEffect(() => {
    const storedLogs = localStorage.getItem(`terminalLogs-${orgName}/${repoName}-${docType}`) || '[]';
    setTerminalData(storedLogs ? JSON.parse(storedLogs) : [`Welcome to ${docType} Documentation Generator`]);
  }, [orgName, repoName, docType]);

  const triggerDocStringGen = useCallback(() => {
    setIsStarted({ message: '', inProgress: true });
    docBackendFn(orgName || '', id, repoName || '')
      .then((response) => {
        notification.success({ message: response.message });
        console.log("response ---> ",response);
        setIsStarted({ message: response.message, inProgress: response.in_progress });
        setIsFlexVisible(true);
        initTerminalData();
        updateTerminalData(['Documentation Generation Started....']);
      })
      .catch((err) => {
        notification.error({ message: err });
        setIsStarted({ message: '', inProgress: false });
      });
  }, [id, notification, orgName, repoName]);

  useEffect(() => {
    if (isStarted.inProgress) {
      const checkStatus = async () => {
        try {
          const resp = await docBackendFnStatus(orgName || '', id, repoName || '');
          if (resp === 'COMPLETE') {
            setIsStarted((prev) => ({ ...prev, inProgress: false }));
          } else {
            setIsStarted((prev) => ({ ...prev, message: resp }));
            updateTerminalData([`$ ${resp}`]);
          }
        } catch (err) {
          console.error(err);
          setIsStarted((prev) => ({ ...prev, inProgress: false }));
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
    setIsFlexVisible((prevState) => !prevState); // Toggle Flex box visibility
  };

  return (
    <Card style={{ marginBottom: '1rem' }}>
      <Flex align="center" justify="space-between" wrap="wrap" gap={16} style={{ marginBottom: '1rem' }}>
        {isStarted.inProgress ? t(`dashboard.${docType}Status`) + "....." : t(`dashboard.${docType}DocBtn`)}
        <Flex align="center" justify="flex-end" wrap="wrap" gap={16} style={{ marginTop: '1rem' }}>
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
              icon={isFlexVisible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            />
          </BaseTooltip>
        </Flex>
      </Flex>
      {isFlexVisible && ( // Conditionally render Flex box based on isFlexVisible state
        <Flex direction="column" style={{ marginTop: '1rem' }}>
          <Terminal name={t('common.generatedLogs')} colorMode={ColorMode.Dark} height="400px">
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </Flex>
      )}
    </Card>
  );
};

export default DocumentationCard;
