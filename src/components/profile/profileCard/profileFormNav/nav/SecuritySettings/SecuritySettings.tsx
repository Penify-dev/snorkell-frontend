import React from 'react';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { PasswordForm } from './passwordForm/PasswordForm/PasswordForm';
import { TwoFactorAuth } from './twoFactorAuth/TwoFactorAuth';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const SecuritySettings: React.FC = () => (
  <BaseCard>
    <BaseRow gutter={[30, 0]}>
      <BaseCol span={24}>
        <PasswordForm />
      </BaseCol>

      <BaseCol span={24}>
        <TwoFactorAuth />
      </BaseCol>
    </BaseRow>
  </BaseCard>
);
