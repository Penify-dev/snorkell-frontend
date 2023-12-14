import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useResponsive } from '@app/hooks/useResponsive';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import Title from 'antd/lib/typography/Title';
import paymentData from './payment.json';
import { PaymentCardsContent } from './PaymentCardsContent';
import { BaseSwitch } from '@app/components/common/BaseSwitch/BaseSwitch';

export const PaymentMethod = () => {
  const { t } = useTranslation();
  const { isTablet } = useResponsive();

  const [switchState, setSwithState] = useState(true);

  const content = (
    <BaseRow gutter={[32, 32]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('Subscriptions')}</BaseForm.Title>
      </BaseCol>

      <div className="payment-switcher">
        <span className={!switchState ? 'active-switch' : ''}>Monthly</span>
        <BaseSwitch defaultChecked onChange={() => setSwithState(!switchState)} />
        <span className={switchState ? 'active-switch' : ''}>Annually</span>
      </div>

      <BaseCol span={24}>
        <BaseSpin spinning={false}>
          <BaseRow gutter={[24, 24]} className="payment">
            {paymentData.map((data) => (
              <PaymentCardsContent {...data} key={data.planName} switchState={switchState} />
            ))}

            <BaseCol span={24} md={12} xxl={8}>
              <BaseCard className="enterprise-plan">
                <Title level={5}>Enterprise</Title>
                <p>Contact us for details</p>
              </BaseCard>
            </BaseCol>
          </BaseRow>
        </BaseSpin>
      </BaseCol>
    </BaseRow>
  );

  return isTablet ? content : <BaseCard>{content}</BaseCard>;
};
