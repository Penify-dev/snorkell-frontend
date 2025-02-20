import React, { useMemo } from 'react';
import { PaymentHistory } from './paymentHistory/PaymentHistory/PaymentHistory';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { PaymentPricing } from './paymentPricing/PaymentPricing';

export const Payments: React.FC = () => {
  const { isTablet } = useResponsive();

  const content = useMemo(
    () => (
      <BaseRow gutter={[0, 30]}>
        <BaseCol span={24}>
          <PaymentPricing />
        </BaseCol>
        {/* <BaseCol span={24}>
          <PaymentHistory />
        </BaseCol> */}
      </BaseRow>
    ),
    [],
  );

  return isTablet ? <BaseCard>{content}</BaseCard> : content;
};
