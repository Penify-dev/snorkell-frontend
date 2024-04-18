import React from 'react';
import { useTranslation } from 'react-i18next';
import { ManOutlined, WomanOutlined } from '@ant-design/icons';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseSelect, Option } from '@app/components/common/selects/BaseSelect/BaseSelect';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';

export const SexItem: React.FC = () => {
  const { t } = useTranslation();

  return (
    <BaseButtonsForm.Item name="gender" label={t('profilePage.heading.gender')}>
      <BaseSelect placeholder="Choose your gender">
        <Option value="male">
          <BaseSpace align="center">
            <ManOutlined />
            {t('forms.stepFormLabels.male')}
          </BaseSpace>
        </Option>
        <Option value="female">
          <BaseSpace align="center">
            <WomanOutlined />
            {t('forms.stepFormLabels.female')}
          </BaseSpace>
        </Option>
      </BaseSelect>
    </BaseButtonsForm.Item>
  );
};
