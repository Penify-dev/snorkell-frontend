import { LoadingOutlined, PoweroffOutlined } from '@ant-design/icons';
import { getDocStringForEntireRepositoryStatus, triggerDocStringForEntireRepository } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { notification } from 'antd';
import Title from 'antd/lib/typography/Title';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';

export const DashboardTerminal: React.FC = () => {
  const navigate = useNavigate();

  const [terminalLineData, setTerminalLineData] = useState<string[]>([]);

  const msgCounterKeyRef = useRef(0);

  const { repoName, orgName } = useParams();

  const [params] = useSearchParams();
  const installation_id = Number(params.get('id'));
  const premium_type = params.has('premium');

  const github_login_id = useAppSelector((state) => state.user.user?.githubLoginId);

  const [isStarted, setIsStarted] = useState({
    message: '',
    inProgress: false,
  });

  useEffect(() => {
    const storedLogs = localStorage.getItem('terminalLogs') || '[]';
    setTerminalLineData(storedLogs ? JSON.parse(storedLogs) : 'Welcome to Snorkell.ai');
  }, []);

  const triggerDocStringGen = useCallback(async () => {
    setIsStarted({ message: '', inProgress: true });
    triggerDocStringForEntireRepository(orgName || '', installation_id, repoName || '', github_login_id || '')
      .then((response) => {
        notification.success({ message: response.message });
        setIsStarted({ message: response.message, inProgress: response.in_progress });
        updateTerminalData(['Documentation Generation Started....']);
      })
      .catch((e) => {
        console.error(e);
        const messageJson = e.toJSON();
        notification.error({ message: `Failed:  ${messageJson.message}` });
        setIsStarted({ message: '', inProgress: false });
        return;
      });
  }, [github_login_id, installation_id, orgName, repoName]);

  // initial check for doc gen status
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const resp = await getDocStringForEntireRepositoryStatus(orgName || '', installation_id, repoName || '');
        setIsStarted((prev) => ({ ...prev, inProgress: resp !== 'COMPLETE' }));
      } catch (e) {
        console.error(e);
      }
    };
    checkStatus();
  }, []);

  let statusId: NodeJS.Timer;

  const statusCheckOnDoc = function (status: 'COMPLETE' | 'IN_PROGRESS') {
    if (status === 'COMPLETE' && statusId) {
      return () => clearInterval(statusId);
    } else if (status === 'IN_PROGRESS') {
      statusId = setInterval(async () => {
        if (isStarted.inProgress) {
          try {
            const resp = await getDocStringForEntireRepositoryStatus(orgName || '', installation_id, repoName || '');
            if (resp === 'COMPLETE') {
              setIsStarted((prev) => ({ ...prev, inProgress: false }));
              clearInterval(statusId);
            }
            setIsStarted((prev) => ({ ...prev, message: resp }));

            msgCounterKeyRef.current += 1;

            updateTerminalData([`$ ${resp}`]);
          } catch (e) {
            console.error(e);
            return () => clearInterval(statusId);
          }
        }
      }, 3000);
    }
  };

  useEffect(() => {
    statusCheckOnDoc('IN_PROGRESS');
  }, [installation_id, isStarted.inProgress, orgName, repoName]);

  const updateTerminalData = (newMessages: string[]) => {
    setTerminalLineData((prev) => {
      const updatedLogs = [...prev, ...newMessages];
      localStorage.setItem('terminalLogs', JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };

  const handleRouteChange = () => {
    navigate(`/profile/payments?accept_payment=${orgName}/${repoName}`);
  };

  return (
    <div className="container">
      <Title level={5}>
        Generate Documentation for{' '}
        <a href={`https://github.com/${orgName}/${repoName}`} target="_blank" rel="noopener noreferrer">
          {orgName}/{repoName}
        </a>
      </Title>

      <div
        style={{
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <BaseButton
          type="primary"
          icon={isStarted.inProgress ? <LoadingOutlined /> : <PoweroffOutlined />}
          onClick={() => triggerDocStringGen()}
          disabled={isStarted.inProgress}
        >
          {isStarted.inProgress ? 'Generating Documentation' : 'Generate for entire repository'}
        </BaseButton>

        {!premium_type && (
          <BaseTooltip placement="topRight" title="Upgrade this repository for premium features" color="blue">
            <BaseButton type="ghost" onClick={handleRouteChange}>
              Upgrade to Premium
            </BaseButton>
          </BaseTooltip>
        )}
      </div>
      <Terminal name="Doc Generating Logs..." colorMode={ColorMode.Dark} height="400px">
        {terminalLineData?.map((line, index) => (
          <TerminalOutput key={`line-${index}`}>{line}</TerminalOutput>
        ))}
      </Terminal>
    </div>
  );
};
