import { LoadingOutlined, PoweroffOutlined } from '@ant-design/icons';
import { getDocStringForEntireRepositoryStatus, triggerDocStringForEntireRepository } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { useAppSelector } from '@app/hooks/reduxHooks';
import Title from 'antd/lib/typography/Title';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';

export const DashboardTerminal: React.FC = () => {
  const [terminalLineData, setTerminalLineData] = useState<React.ReactNode[]>([
    <TerminalOutput key="welcome">Welcome to Snorkell.ai</TerminalOutput>,
  ]);

  const msgCounterKeyRef = useRef(0);

  const { repoName, orgName } = useParams();

  const [params] = useSearchParams();
  const installation_id = Number(params.get('id'));

  const github_login_id = useAppSelector((state) => state.user.user?.githubLoginId);

  const [isStarted, setIsStarted] = useState({
    message: '',
    inProgress: false,
  });

  const triggerDocStringGen = useCallback(async () => {
    try {
      const response = await triggerDocStringForEntireRepository(
        orgName || '',
        installation_id,
        repoName || '',
        github_login_id || '',
      );
      setIsStarted({ message: response.message, inProgress: response.inProgress });
    } catch (e) {
      console.error(e);
      return;
    }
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

  useEffect(() => {
    const statusId = setInterval(async () => {
      if (isStarted.inProgress) {
        const resp = await getDocStringForEntireRepositoryStatus(orgName || '', installation_id, repoName || '');
        setIsStarted((prev) => ({ ...prev, message: resp }));

        if (resp === 'COMPLETE') {
          setIsStarted((prev) => ({ ...prev, inProgress: false }));
        }

        msgCounterKeyRef.current += 1;

        setTerminalLineData((prev) => [
          ...prev,
          <TerminalOutput key={`msg:${msgCounterKeyRef.current}`}>{`$ ${resp}`}</TerminalOutput>,
        ]);
      }
    }, 3000);

    return () => clearInterval(statusId);
  }, [installation_id, isStarted.inProgress, orgName, repoName]);

  return (
    <div className="container">
      <Title level={5}>
        Generate Documentation for{' '}
        <a href={`https://github.com/${orgName}/${repoName}`} target="_blank" rel="noopener noreferrer">
          {orgName}/{repoName}
        </a>
      </Title>
      <BaseButton
        type="primary"
        icon={isStarted.inProgress ? <LoadingOutlined /> : <PoweroffOutlined />}
        onClick={() => triggerDocStringGen()}
        disabled={isStarted.inProgress}
        style={{ marginBottom: '16px' }}
      >
        {isStarted.inProgress ? 'Generating Documentation' : 'Generate for entire repository'}
      </BaseButton>

      <Terminal name="Doc Generating Logs..." colorMode={ColorMode.Dark} height="400px">
        {terminalLineData}
      </Terminal>
    </div>
  );
};
