import React from 'react';
import { DashboardInfo } from '../dashboard/DashboardInfo/DashboardInfo';
import { LargeTutorialContent, SmallTutorialContent } from './Tutorial.styles';

interface TutorialContentProps {
  step: number;
}

export const TutorialContent: React.FC<TutorialContentProps> = ({ step }) => {
  switch (step) {
    case 0:
      return (
        <LargeTutorialContent>
          <DashboardInfo isModal={false} />
        </LargeTutorialContent>
      );
    case 1:
      return (
        <SmallTutorialContent>
          Here you can find all the navigation options.
        </SmallTutorialContent>
      );
    case 2:
      return (
        <SmallTutorialContent>
          Click here to collapse or expand the menu.
        </SmallTutorialContent>
      );
    default:
      return null;
  }
};
