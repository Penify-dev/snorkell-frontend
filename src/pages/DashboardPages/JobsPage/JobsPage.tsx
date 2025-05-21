import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { AllJobsList } from '@app/components/jobs/AllJobsList/AllJobsList';

/**
 * Renders the Jobs Dashboard page with a title and all jobs list.
 */
const JobsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>Jobs Dashboard</PageTitle>
      <DashboardWrapper>
        <AllJobsList />
      </DashboardWrapper>
    </>
  );
};

export default JobsPage;
