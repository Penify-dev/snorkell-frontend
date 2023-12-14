import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { PaymentsTable } from '@app/components/profile/profileCard/profileFormNav/nav/payments/paymentHistory/PaymentsTable/PaymentsTable';
import { getPaymentHistory, Payment as IPayment } from '@app/api/paymentHistory.api';
import * as S from './PaymentHistory.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const PaymentHistory: React.FC = () => {
  const [history, setHistory] = useState<IPayment[]>([]);

  const { t } = useTranslation();

  useEffect(() => {
    getPaymentHistory()
      .then((resp) => resp.json())
      .then((data) => {
        setHistory(data);
      });
  }, []);

  const content = (
    <BaseRow gutter={[32, 32]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('profile.nav.payments.paymentHistory')}</BaseForm.Title>
      </BaseCol>

      <BaseCol span={24}>
        <S.ContentWrapper isEmptyHistory={history.length === 0}>
          <PaymentsTable payments={history} />
        </S.ContentWrapper>
      </BaseCol>
    </BaseRow>
  );

  return content;
};
