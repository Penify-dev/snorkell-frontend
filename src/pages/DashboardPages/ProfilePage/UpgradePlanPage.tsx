import React from 'react';
import { useTranslation } from 'react-i18next';
import { UpgradePlan } from '@app/components/profile/profileCard/profileFormNav/nav/upgradePlan/UpgradePlan';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';

const UpgradePlanPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('profilePage.nav.upgradePlan')}</PageTitle>
      <UpgradePlan />
    </>
  );
};

export default UpgradePlanPage;
