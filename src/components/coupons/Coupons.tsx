import { useAppSelector } from '@app/hooks/reduxHooks';
import { isEmailValid } from '@app/utils/utils';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from '@app/hooks/useResponsive';
import { CouponTable } from './couponTable/CouponTable';
import { EmailUpdateForm } from '../auth/EmailUpdateForm/EmailUpdateForm';
import { NeumorphicContainer, RedeemButton, StatsContainer } from './Coupons.styles';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { BaseCard } from '../common/BaseCard/BaseCard';

export const Coupons = () => {
  const { t } = useTranslation();
  const { isTablet } = useResponsive();

  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();

  const content = (
    <NeumorphicContainer>
      <BaseRow gutter={[0, 20]}>
        <BaseCol span={24}>
          {!(user?.email && isEmailValid(user.email.name)) ? (
            <StatsContainer>
              Please<a type="link" onClick={() => window.open('/redeem-coupon', '_self')}>
                click here
              </a>
              <span style={{ color: '#ffa500' }}>{t('common.addEmailWarning')}</span>
            </StatsContainer>
          ) : null}
        </BaseCol>

        <BaseCol span={24}>
          <CouponTable />
        </BaseCol>
      </BaseRow>
    </NeumorphicContainer>
  );

  if (!user) return null;

  return (
    <>
      {isTablet ? <BaseCard>{content}</BaseCard> : content}
      <EmailUpdateForm />
    </>
  );
};
