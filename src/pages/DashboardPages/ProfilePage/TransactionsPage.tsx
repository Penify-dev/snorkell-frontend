import React from 'react';
import { useTranslation } from 'react-i18next';
import { Transactions } from '@app/components/profile/profileCard/profileFormNav/nav/transactions/Transactions';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';

const TransactionsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('profilePage.nav.transactions')}</PageTitle>
      <Transactions />
    </>
  );
};

export default TransactionsPage;
