import { PoweroffOutlined } from '@ant-design/icons';
import { triggerDocStringForEntireRepository } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import Title from 'antd/lib/typography/Title';
import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';

export const DashboardTerminal: React.FC = () => {
  const [terminalLineData, setTerminalLineData] = useState([
    <TerminalOutput key="welcome">Welcome to Snorkell.ai</TerminalOutput>,
  ]);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id: number = parseInt(queryParams.get('id') as string);

  const { repoName, orgName } = useParams();

  const onInput = (terminalInput: string) =>
    setTerminalLineData((prev) => [...prev, <TerminalOutput key="msg">{`$ ${terminalInput}`}</TerminalOutput>]);

  const triggerDocStringGen = async () => {
    await triggerDocStringForEntireRepository(id);
  };

  return (
    <div className="container">
      <Title level={5}>
        Generate Documentation for {orgName}/{repoName}
      </Title>
      <BaseButton
        type="primary"
        icon={<PoweroffOutlined />}
        onClick={() => triggerDocStringGen()}
        style={{ marginBottom: '16px' }}
      >
        Generate for entire repository
      </BaseButton>

      <Terminal name="Documentation Generated Logs" colorMode={ColorMode.Dark} onInput={onInput} height="400px">
        {terminalLineData}
      </Terminal>
    </div>
  );
};
