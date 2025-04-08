import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppTutorial } from './AppTutorial';

interface TutorialWrapperProps {
  isOpen?: boolean;
  onClose?: () => void;
}

/**
 * A React functional component that wraps an AppTutorial component with router hooks.
 *
 * @typedef {Object} TutorialWrapperProps
 * @property {boolean} isOpen - Indicates if the tutorial is open or not.
 * @property {function} onClose - Callback function to handle closing the tutorial.
 *
 * @param {TutorialWrapperProps} props - The component's properties.
 * @returns {React.ReactNode} - The rendered TutorialWrapper component.
 *
 * Example usage:
 * <TutorialWrapper isOpen={true} onClose={() => console.log('Tutorial closed')} />
 */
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
