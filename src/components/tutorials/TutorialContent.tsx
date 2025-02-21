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
          Here you will find list of all Git Repositories be GitHub, BitBucket, GitLab, AzureDevops.
        </SmallTutorialContent>
      );
    case 2:
      return (
        <SmallTutorialContent>
          If you ever plan to leverage Penify-CLI, this page will help you.
        </SmallTutorialContent>
      );
    default:
      return null;
  }
};
