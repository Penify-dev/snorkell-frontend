import { useAppSelector } from '@app/hooks/reduxHooks';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { isEmailValid } from '@app/utils/utils';
import { BaseButton } from '../common/BaseButton/BaseButton';
import { useTranslation } from 'react-i18next';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseCard } from '../common/BaseCard/BaseCard';
import { BaseSpace } from '../common/BaseSpace/BaseSpace';
import { CouponTable } from './couponTable/CouponTable';
import { EmailUpdateForm } from '../auth/EmailUpdateForm/EmailUpdateForm';

export const Coupons = () => {
  const { t } = useTranslation();
  const { isTablet } = useResponsive();

  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();

  const content = (
    <BaseRow gutter={[0, 20]}>
      <BaseCol span={24}>
        {!(user?.email && isEmailValid(user.email.name)) ? (
          <BaseSpace align="center" style={{ color: '#ffa500' }}>
            *
            <BaseButton type="link" onClick={() => navigate('/redeem-coupon')} style={{ padding: '0' }}>
              {t('common.clickHere')}
            </BaseButton>
            {t('common.addEmailWarning')}
          </BaseSpace>
        ) : null}
      </BaseCol>

      <BaseCol span={24}>
        <CouponTable />
      </BaseCol>
    </BaseRow>
  );

  if (!user) return null;

  return (
    <>
      {isTablet ? <BaseCard>{content}</BaseCard> : content}
      <EmailUpdateForm />
    </>
  );
};
