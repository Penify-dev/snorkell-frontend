import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheetManager } from 'styled-components';
import { PaymentsTable } from '@app/components/profile/profileCard/profileFormNav/nav/payments/paymentHistory/PaymentsTable/PaymentsTable';
import { ContentWrapper } from './PaymentHistory.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { PaymentHistoryTypes, getPaymentHistory } from '@app/api/payment.api';

export const PaymentHistory: React.FC = () => {
  const [history, setHistory] = useState<PaymentHistoryTypes[]>([]);

  useEffect(() => {
    getPaymentHistory()
      .then((data) => setHistory(data))
      .catch((err) => console.error(err));
  }, []);

  const content = useMemo(
    () => (
      <BaseRow gutter={[16, 16]}>
        <BaseCol span={24}>
          <StyleSheetManager shouldForwardProp={(prop) => prop !== 'isEmptyHistory'}>
            <ContentWrapper isEmptyHistory={history.length === 0}>
              <PaymentsTable payments={history} />
            </ContentWrapper>
          </StyleSheetManager>
        </BaseCol>
      </BaseRow>
    ),
    [history],
  );

  return content;
};
