import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { ApiKeys } from '@app/components/apiKeys/ApiKeys';

const ApiKeysPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('sidebar.apiKeys')}</PageTitle>
      <ApiKeys />
    </>
  );
};

export default ApiKeysPage;
