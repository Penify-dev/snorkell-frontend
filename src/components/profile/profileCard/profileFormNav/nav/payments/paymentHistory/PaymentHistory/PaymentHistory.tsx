import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheetManager } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { PaymentsTable } from '@app/components/profile/profileCard/profileFormNav/nav/payments/paymentHistory/PaymentsTable/PaymentsTable';
import { ContentWrapper } from './PaymentHistory.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { PaymentHistoryTypes, getPaymentHistory } from '@app/api/payment.api';
import { PaymentPricing } from '../../paymentPricing/PaymentPricing';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';

export const PaymentHistory: React.FC = () => {
  const [history, setHistory] = useState<PaymentHistoryTypes[]>([]);

  const { t } = useTranslation();

  useEffect(() => {
    getPaymentHistory()
      .then((data) => setHistory(data))
      .catch((err) => console.error(err));
  }, []);
  const { isTablet } = useResponsive();

  const content = useMemo(
    () => (
      <BaseRow gutter={[32, 32]}>
        <BaseCol span={24}>
          <BaseButtonsForm.Item>
          <BaseButtonsForm.Title>{t('profilePage.heading.paymentHistory')}</BaseButtonsForm.Title>
          </BaseButtonsForm.Item>
        </BaseCol>

        <BaseCol span={24}>
        <PaymentsTable payments={history} />
        </BaseCol>
      </BaseRow>
    ),
    [history, t],
  );
  return isTablet ? <BaseCard>{content}</BaseCard> : content;
};
