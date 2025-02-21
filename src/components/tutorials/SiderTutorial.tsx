import React from 'react';
import Joyride, { Step } from 'react-joyride';

interface SiderTutorialProps {
  run: boolean;
  setRun: (run: boolean) => void;
}

export const SiderTutorial: React.FC<SiderTutorialProps> = ({ run, setRun }) => {
  const steps: Step[] = [
    {
      target: '.sider-logo',
      content: 'Welcome to the application! This is your navigation menu.',
      placement: 'right',
    },
    {
      target: '.menu-items',
      content: 'Here you can find all the navigation options.',
      placement: 'right',
    },
    {
      target: '.toggle-button',
      content: 'Click here to collapse or expand the menu.',
      placement: 'right',
    },
  ];

  const handleTourCallback = (data: any) => {
    const { status } = data;
    if (status === 'finished' || status === 'skipped') {
      setRun(false);
      localStorage.setItem('tutorialComplete', 'true');
    }
  };

  return (
    <Joyride
      steps={steps}
      run={run}
      continuous
      showSkipButton
      showProgress
      callback={handleTourCallback}
      styles={{
        options: {
          primaryColor: '#1890ff',
        },
      }}
    />
  );
};
