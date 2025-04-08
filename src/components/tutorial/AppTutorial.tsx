import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { featureList } from '@app/components/dashboard/DashboardInfo/DashboardInfoList/DashboardInfoList';
import parse from 'html-react-parser';
import { FeatureCarousel } from './FeatureCarousel';

// Welcome step plus the features from featureList
export const tutorialSteps: Step[] = [
  {
    target: 'body',
    content: <FeatureCarousel features={featureList} />,
    placement: 'center',
    disableBeacon: true,
  },
  {
    target: 'a[href="/repositories"]',  // Target link with exact href
    content: "Welcome to the Repositories page! Here you will see all the Git Repos.",
    placement: 'right',
    disableBeacon: true,
  },
  {
    target: 'a[href="/penify-api-keys"]',  // Target link with exact href
    content: "Welcome to the API Keys page! Here you can manage your API keys.",
    placement: 'right',
    disableBeacon: true,
  },
];

// Helper function to determine placement for each feature
function getPlacementForFeature(index: number): string {
  const placements = [
    'bottom',
    'bottom',
    'right',
    'right',
    'center'
  ];
  
  return placements[index] || 'center';
}

interface AppTutorialProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const AppTutorial: React.FC<AppTutorialProps> = ({ isOpen = false, onClose }) => {
  const [run, setRun] = useState(isOpen);
  const theme = useAppSelector((state) => state.theme.theme);
  
  // This effect ensures run state updates when isOpen prop changes
  useEffect(() => {
    console.log('Tutorial component - isOpen changed:', isOpen);
    setRun(isOpen);
  }, [isOpen]);
  
  // Add a delay to ensure DOM elements are available
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        console.log('Starting tutorial after delay');
        setRun(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, type, index } = data;
    
    console.log('Joyride callback -', {
      type,
      status,
      index,
      isOpen
    });
    
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setRun(false);
      if (onClose) {
        onClose();
      }
    }
  };

  return (
    <Joyride
      run={run}
      steps={tutorialSteps}
      continuous={true}
      showSkipButton={true}
      showProgress={true}
      disableOverlayClose={true}
      spotlightClicks={true}
      callback={handleJoyrideCallback}
      styles={{
        options: {
          primaryColor: theme === 'dark' ? '#1890ff' : '#1890ff',
          textColor: theme === 'dark' ? '#ffffff' : '#333333',
          backgroundColor: theme === 'dark' ? '#141414' : '#ffffff',
          arrowColor: theme === 'dark' ? '#141414' : '#ffffff',
          overlayColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 10000,
        },
        tooltip: {
          fontSize: '14px',
          padding: '15px',
          maxWidth: '90vw', // Responsive width based on viewport
          width: '700px',   // Fixed width for larger screens
          boxSizing: 'border-box',
        },
        tooltipContainer: {
          textAlign: 'center'
        },
        buttonNext: {
          marginLeft: 10
        },
        buttonBack: {
          marginRight: 10
        },
        spotlight: {
          backgroundColor: 'transparent',
        }
      }}
    />
  );
};
