import { LoadingOutlined, PoweroffOutlined } from '@ant-design/icons';
import { getDocStringForEntireRepositoryStatus, triggerDocStringForEntireRepository } from '@app/api/analytics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex } from 'antd';
import Title from 'antd/es/typography/Title';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTheme } from 'styled-components';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';

export const DashboardTerminal: React.FC = () => {
  const navigate = useNavigate();
  const { notification } = useFeedback();
  const { t } = useTranslation();

  const [terminalData, setTerminalData] = useState<string[]>([]);
  const [isStarted, setIsStarted] = useState({ message: '', inProgress: false });
  const [isFlexVisible, setIsFlexVisible] = useState(false); // New state for managing Flex visibility
  const { repoName, orgName } = useParams();
  const [params] = useSearchParams();
  const id: number = parseInt(params.get('id') as string);
  const premium_type = params.has('premium');
  const githubLoginId = useAppSelector((state) => state.user.user?.githubLoginId);

  useEffect(() => {
    const storedLogs = localStorage.getItem(`terminalLogs-${orgName}/${repoName}`) || '[]';
    setTerminalData(storedLogs ? JSON.parse(storedLogs) : 'Welcome to Penify');
  }, [orgName, repoName]);

  const triggerDocStringGen = useCallback(() => {
    setIsStarted({ message: '', inProgress: true });
    triggerDocStringForEntireRepository(orgName || '', id, repoName || '', githubLoginId || '')
      .then((response) => {
        notification.success({ message: response.message });
        setIsStarted({ message: response.message, inProgress: response.in_progress });
        initTerminalData();
        updateTerminalData(['Documentation Generation Started....']);
      })
      .catch((err) => {
        notification.error({ message: err });
        setIsStarted({ message: '', inProgress: false });
      });
  }, [githubLoginId, id, notification, orgName, repoName]);

  useEffect(() => {
    if (isStarted.inProgress) {
      const checkStatus = async () => {
        try {
          const resp = await getDocStringForEntireRepositoryStatus(orgName || '', id, repoName || '');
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
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  const initTerminalData = () => {
    setTerminalData(() => {
      const updatedLogs: string[] = [];
      localStorage.setItem(`terminalLogs-${orgName}/${repoName}`, JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  const handlePopupClick = () => {
    setIsFlexVisible((prevState) => !prevState); // Toggle Flex box visibility
  };

  return (
    <>
      <p><Flex align="center" justify="space-between" wrap="wrap" gap={16} style={{ marginBottom: '1rem' }}>
        <BaseButton
          type="primary"
          icon={isStarted.inProgress ? <LoadingOutlined /> : <PoweroffOutlined />}
          onClick={() => triggerDocStringGen()}
          disabled={isStarted.inProgress}
        >
          {isStarted.inProgress ? t('dashboard.generateDocStatus') : t('dashboard.generateDocBtn')}
        </BaseButton>

        <BaseButton type="default" onClick={handlePopupClick}>
          {isFlexVisible ? t('dashboard.hideTerminal') : t('dashboard.showTerminal')}
        </BaseButton>
      </Flex>
      </p>

      {isFlexVisible && ( // Conditionally render Flex box based on isFlexVisible state
        <Flex direction="column" style={{ marginTop: '1rem' }}>
          <Terminal name={t('common.generatedLogs')} colorMode={ColorMode.Dark} height="400px">
            {terminalData.map((line, index) => (
              <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
            ))}
          </Terminal>
        </Flex>
      )}
    </>
  );
};
