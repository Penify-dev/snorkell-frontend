import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppTutorial } from './AppTutorial';

interface TutorialWrapperProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const TutorialWrapper: React.FC<TutorialWrapperProps> = ({ isOpen, onClose }) => {
  // Use router hooks safely within the Router context
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <AppTutorial
      isOpen={isOpen}
      onClose={onClose}
      location={location}
      navigate={navigate}
    />
  );
};
