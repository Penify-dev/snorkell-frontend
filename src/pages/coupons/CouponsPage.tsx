import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { useResponsive } from '@app/hooks/useResponsive';
import { useMemo } from 'react';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { CouponTable } from './couponTable/CouponTable';

const CouponsPage: React.FC = () => {
  const { isTablet } = useResponsive();

  const content = useMemo(
    () => (
      <BaseRow gutter={[0, 20]}>
        <BaseCol span={24}>
          <CouponTable />
        </BaseCol>
      </BaseRow>
    ),
    [],
  );

  const user = useAppSelector((state) => state.user.user);
  if (!user) return null; // exit if user is not defined

  return (
    <>
      <PageTitle>Coupons</PageTitle>
      {isTablet ? <BaseCard>{content}</BaseCard> : content}
    </>
  );
};

export default CouponsPage;
