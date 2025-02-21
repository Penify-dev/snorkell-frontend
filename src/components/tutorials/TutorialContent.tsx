import React from 'react';
import { DashboardInfo } from '../dashboard/DashboardInfo/DashboardInfo';
import styled from 'styled-components';

const LargeTutorialContent = styled.div`
  min-height: 40vh;
  .feature-carousel {
    .ant-image {
      width: 100%;
      img {
        max-height: 50vh;
        object-fit: contain;
      }
    }
  }
`;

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
      return <div>Here you can find all the navigation options.</div>;
    case 2:
      return <div>Click here to collapse or expand the menu.</div>;
    default:
      return null;
  }
};
