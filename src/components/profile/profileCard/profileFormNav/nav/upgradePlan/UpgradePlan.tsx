import React, { useMemo } from 'react';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { PaymentPricing } from '../payments/paymentPricing/PaymentPricing';
import { DashboardFooter } from '../../footer/Footer';

/**
 * The UpgradePlan component shows subscription plans and pricing information.
 * It is specifically focused on allowing users to upgrade their subscription.
 */
export const UpgradePlan: React.FC = () => {
  const { isTablet } = useResponsive();

  const content = useMemo(
    () => (
      <BaseRow gutter={[0, 30]}>
        <BaseCol span={24}>
          <PaymentPricing />
        </BaseCol>
        <BaseCol span={24}>
          <DashboardFooter placement="Payment" />
        </BaseCol>
      </BaseRow>
    ),
    [],
  );

  return isTablet ? <BaseCard>{content}</BaseCard> : content;
};
