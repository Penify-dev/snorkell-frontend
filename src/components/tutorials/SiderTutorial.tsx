import React from 'react';
import Joyride, { Step } from 'react-joyride';
import { TutorialContent } from './TutorialContent';
import { TutorialWrapper } from './Tutorial.styles';

interface SiderTutorialProps {
  run: boolean;
  setRun: (run: boolean) => void;
}

export const SiderTutorial: React.FC<SiderTutorialProps> = ({ run, setRun }) => {
  const steps: Step[] = [
    {
      target: '#root',
      content: <TutorialContent step={0} />,
      placement: 'center',
      styles: {
        tooltip: {
          width: '80vw',
          maxWidth: '600px',
          backgroundColor: '#1a1a1a'
        },
        options: {
          arrowColor: '#1a1a1a'
        }
      }
    },
    {
      target: '.penify-dashboard-class',
      content: <TutorialContent step={1} />,
      placement: 'right',
      styles: {
        tooltip: {
          width: '300px',
          backgroundColor: '#1a1a1a'
        },
        options: {
          arrowColor: '#1a1a1a'
        }
      }
    },
    {
        target: '.penify-api-keys-class',
        content: <TutorialContent step={2} />,
        placement: 'right',
        styles: {
          tooltip: {
            width: '300px',
            backgroundColor: '#1a1a1a'
          },
          options: {
            arrowColor: '#1a1a1a'
          }
        }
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
    <TutorialWrapper style={{ padding: "10px" }}>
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
            backgroundColor: '#1a1a1a',
            textColor: '#fff',
            overlayColor: 'rgba(0, 0, 0, 0.85)',
          },
        }}
      />
    </TutorialWrapper>
  );
};
