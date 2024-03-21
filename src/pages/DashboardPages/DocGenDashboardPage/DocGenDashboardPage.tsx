import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { ListAllRepos } from '@app/components/dashboard/DashboardList/ListAllRepos/ListAllRepos';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';

const DocGenDashboardPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('dashboard.title')}</PageTitle>
      <DashboardWrapper>
        <ListAllRepos />
      </DashboardWrapper>
    </>
  );
};

export default DocGenDashboardPage;
