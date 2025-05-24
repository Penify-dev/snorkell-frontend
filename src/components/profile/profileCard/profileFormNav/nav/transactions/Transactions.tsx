import React, { useMemo } from 'react';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { PaymentHistory } from '../payments/paymentHistory/PaymentHistory/PaymentHistory';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useTranslation } from 'react-i18next';

/**
 * The Transactions component shows a user's past payment history and transaction details.
 * It focuses specifically on displaying transaction records.
 */
export const Transactions: React.FC = () => {
  const { isTablet } = useResponsive();
  const { t } = useTranslation();

  const content = useMemo(
    () => (
      <BaseRow gutter={[0, 16]}>
        <BaseCol span={24}>
          <BaseForm.Title style={{ marginBottom: '12px', fontSize: '16px' }}>{t('profilePage.heading.paymentHistory')}</BaseForm.Title>
        </BaseCol>
        <BaseCol span={24}>
          <PaymentHistory />
        </BaseCol>
      </BaseRow>
    ),
    [t],
  );

  return isTablet ? <BaseCard>{content}</BaseCard> : content;
};
