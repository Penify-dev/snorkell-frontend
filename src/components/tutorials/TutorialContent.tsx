import React from 'react';
import { DashboardInfo } from '../dashboard/DashboardInfo/DashboardInfo';

interface TutorialContentProps {
  step: number;
}

export const TutorialContent: React.FC<TutorialContentProps> = ({ step }) => {
  switch (step) {
    case 0:
      return <DashboardInfo isModal={false} />;
    case 1:
      return <div>Here you can find all the navigation options.</div>;
    case 2:
      return <div>Click here to collapse or expand the menu.</div>;
    default:
      return null;
  }
};
