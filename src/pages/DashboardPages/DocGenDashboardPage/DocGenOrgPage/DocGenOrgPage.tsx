import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { ListOrgs } from '@app/components/dashboard/DashboardList/ListOrgs/ListOrgs';

const DocGenOrgPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('dashboard.title')}</PageTitle>
      <DashboardWrapper>
        <ListOrgs />
      </DashboardWrapper>
    </>
  );
};

export default DocGenOrgPage;
