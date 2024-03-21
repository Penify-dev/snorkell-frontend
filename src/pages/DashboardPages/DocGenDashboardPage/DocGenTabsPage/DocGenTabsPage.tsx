import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardTabs } from '@app/components/dashboard/DashboardTabs/DashboardTabs';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';

const DocGenTabsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('dashboard.title')}</PageTitle>
      <DashboardWrapper>
        <DashboardTabs />
      </DashboardWrapper>
    </>
  );
};

export default DocGenTabsPage;
