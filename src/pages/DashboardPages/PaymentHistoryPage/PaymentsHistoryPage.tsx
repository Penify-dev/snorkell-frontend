import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { PaymentHistory } from '@app/components/profile/profileCard/profileFormNav/nav/payments/paymentHistory/PaymentHistory/PaymentHistory';

const PaymentsHistoryPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('profilePage.nav.paymentHistory')}</PageTitle>
      <PaymentHistory />
    </>
  );
};

export default PaymentsHistoryPage;
