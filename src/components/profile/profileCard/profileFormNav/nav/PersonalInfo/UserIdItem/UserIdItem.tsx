import React from 'react';
import { useTranslation } from 'react-i18next';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';

export const UserIdItem: React.FC = () => {
  const { t } = useTranslation();

  return (
    <BaseButtonsForm.Item name="id" label={t('profilePage.heading.userID')} $isSuccess={true}>
      <BaseInput disabled={true} />
    </BaseButtonsForm.Item>
  );
};
