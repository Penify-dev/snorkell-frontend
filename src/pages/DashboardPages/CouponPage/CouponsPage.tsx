import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { Coupons } from '@app/components/coupons/Coupons';

const CouponsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('sidebar.coupons')}</PageTitle>
      <Coupons />
    </>
  );
};

export default CouponsPage;
