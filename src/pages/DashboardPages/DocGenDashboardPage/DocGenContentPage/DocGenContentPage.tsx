import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { DashboardContent } from '@app/components/dashboard/DashboardContent/DashboardContent';

const DocGenContentPage: React.FC = () => {
  const { t } = useTranslation();
  

  return (
    <>
      <PageTitle>Repository Analysis Dashboard</PageTitle>

      <DashboardWrapper>
        <DashboardContent />
      </DashboardWrapper>
    </>
  );
};

export default DocGenContentPage;
