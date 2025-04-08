import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { featureList } from '@app/components/dashboard/DashboardInfo/DashboardInfoList/DashboardInfoList';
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
    target: 'a[href="/repositories"]',
    content: (
      <div>
        <h3 style={{ marginBottom: '12px', fontWeight: 600 }}>Repositories</h3>
        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>
          Here you'll find all your connected Git repositories. You can easily manage, search, and interact with your repositories.
        </p>
        <div style={{ marginTop: '8px', fontSize: '13px', color: '#888888' }}>
          Tip: Click on any repository to see detailed information and actions.
        </div>
      </div>
    ),
    placement: 'right',
    disableBeacon: true,
    spotlightPadding: 5,
  },
  {
    target: 'a[href="/penify-api-keys"]',
    content: (
      <div>
        <h3 style={{ marginBottom: '12px', fontWeight: 600 }}>API Keys</h3>
        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>
          Manage your API keys for integration with other services. Create, view, or revoke keys securely from this page.
        </p>
        <div style={{ marginTop: '8px', fontSize: '13px', color: '#888888' }}>
          Tip: For security, remember to regenerate keys periodically.
        </div>
      </div>
    ),
    placement: 'right',
    disableBeacon: true,
    spotlightPadding: 5,
  },
  {
    target: '[data-element="repo-card"]',
    content: (
      <div>
        <h3 style={{ marginBottom: '12px', fontWeight: 600 }}>Repository Details</h3>
        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>
          Click on any repository to view detailed information, recent activities, and available actions.
        </p>
        <div style={{ marginTop: '8px', fontSize: '13px', color: '#888888' }}>
          Tip: Try clicking on this repository card now to explore its details.
        </div>
      </div>
    ),
    placement: 'right',
    disableBeacon: true,
    spotlightPadding: 5,
  },
  
];

// Helper function to determine placement for each feature
/**
 * Determines the placement for a given feature index.
 *
 * @param {number} index - The index of the feature for which to determine the placement. Must be within the range of valid indices in the placements array.
 * @returns {string} - The placement for the feature, or 'center' if the index is out of bounds.
 */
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
    setRun(isOpen);
  }, [isOpen]);
  
  // Add a delay to ensure DOM elements are available
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setRun(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  /**
   * Handles the callback from a joyride session.
   *
   * @param {CallBackProps} data - The callback data object containing the status of the joyride session.
   * @returns {void}
   *
   * @example
   * // Example usage:
   * handleJoyrideCallback({
   *   status: STATUS.FINISHED,
   *   stepIndex: 0,
   *   tourName: 'welcomeTour'
   * });
   */
  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setRun(false);
      if (onClose) {
        onClose();
      }
    }
  };

  // Custom button styling
  const buttonStyle = {
    backgroundColor: theme === 'dark' ? '#1890ff' : '#1890ff',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.3s',
    margin: '0 5px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
  };

  const secondaryButtonStyle = {
    backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0',
    color: theme === 'dark' ? '#fff' : '#333',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.3s',
    margin: '0 5px'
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
      hideCloseButton={false}
      callback={handleJoyrideCallback}
      locale={{
        back: 'Previous',
        close: 'Close',
        last: 'Finish',
        next: 'Next',
        skip: 'Skip tour'
      }}
      floaterProps={{
        disableAnimation: false,
        styles: {
          floater: {
            filter: 'drop-shadow(0px 2px 8px rgba(0, 0, 0, 0.15))'
          }
        }
      }}
      styles={{
        options: {
          primaryColor: theme === 'dark' ? '#1890ff' : '#1890ff',
          textColor: theme === 'dark' ? '#ffffff' : '#333333',
          backgroundColor: theme === 'dark' ? '#1f1f1f' : '#ffffff',
          arrowColor: theme === 'dark' ? '#1f1f1f' : '#ffffff',
          overlayColor: 'rgba(0, 0, 0, 0.65)',
          zIndex: 10000,
        },
        tooltip: {
          fontSize: '14px',
          padding: '20px',
          maxWidth: '90vw',
          width: 'auto',
          maxWidth: '500px',
          boxSizing: 'border-box',
          borderRadius: '8px',
          boxShadow: theme === 'dark' 
            ? '0 3px 14px rgba(0, 0, 0, 0.4)' 
            : '0 3px 14px rgba(0, 0, 0, 0.15)',
        },
        tooltipContainer: {
          textAlign: 'left'
        },
        tooltipTitle: {
          margin: '0 0 10px 0',
          fontSize: '18px',
          fontWeight: 600
        },
        tooltipContent: {
          padding: '5px 0 15px 0',
          fontSize: '14px',
          lineHeight: 1.6
        },
        buttonNext: {
          ...buttonStyle,
          marginLeft: 5
        },
        buttonBack: {
          ...secondaryButtonStyle,
          marginRight: 5
        },
        buttonSkip: {
          ...secondaryButtonStyle,
          fontSize: '13px',
          padding: '6px 12px'
        },
        buttonClose: {
          color: theme === 'dark' ? '#aaa' : '#666',
          right: 8,
          top: 8
        },
        spotlight: {
          backgroundColor: 'transparent',
          borderRadius: '4px'
        },
        spotlightLegacy: {
          boxShadow: `0 0 0 9999px ${theme === 'dark' 
            ? 'rgba(0, 0, 0, 0.85)' 
            : 'rgba(0, 0, 0, 0.65)'}`
        },
        overlay: {
          mixBlendMode: 'normal',
          position: 'fixed'
        },
        progress: {
          background: theme === 'dark' ? '#333' : '#eee',
          height: '4px',
          marginTop: '15px'
        },
        progressBar: {
          background: theme === 'dark' ? '#1890ff' : '#1890ff',
          height: '4px',
          transition: 'width 0.5s ease'
        }
      }}
    />
  );
};
