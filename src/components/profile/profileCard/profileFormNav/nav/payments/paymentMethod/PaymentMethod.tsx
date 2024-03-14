import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useResponsive } from '@app/hooks/useResponsive';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import paymentData from './payment.json';
import { PaymentCardsContent } from './PaymentCardsContent';
import { BaseSwitch } from '@app/components/common/BaseSwitch/BaseSwitch';
import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import DownOutlined from '@ant-design/icons/lib/icons/DownOutlined';
import { exchangeRateApi } from '@app/api/anayltics.api';
import { useLocation } from 'react-router-dom';

export const PaymentMethod = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const { t } = useTranslation();
  const { isTablet } = useResponsive();
  const [currency, setCurrency] = useState(searchParams.get('currency') || 'INR'); // Default currency

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [switchState, setSwithState] = useState(false);
  const positionItems = [
    {
      key: 'USD',
      label: 'USD',
      onClick: () => setCurrency('USD'),
    },
    {
      key: 'INR',
      label: 'INR',
      onClick: () => setCurrency('INR'),
    },
  ];
  let exchangeRateUSDToINR = 83;
  exchangeRateApi()
    .then((data) => {
      exchangeRateUSDToINR = data;
    })
    .catch((error) => {
      // eslint-disable-next-line no-console
      console.error('Error:', error);
      exchangeRateUSDToINR = 83;
    });

  const content = (
    <BaseRow gutter={[32, 32]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('Subscriptions')}</BaseForm.Title>
      </BaseCol>

      <div className="payment-switcher">
        <span className={!switchState ? 'active-switch' : ''}>Monthly</span>
        <BaseSwitch defaultChecked={false} onChange={() => setSwithState(!switchState)} />
        <span className={switchState ? 'active-switch' : ''}>Annually</span>
        <BaseDropdown menu={{ items: positionItems }} trigger={['click']}>
          <BaseButton
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            Currency - {currency} <DownOutlined />
          </BaseButton>
        </BaseDropdown>
      </div>

      <BaseCol span={24}>
        <BaseSpin spinning={false}>
          <BaseRow gutter={[24, 24]} className="payment">
            {paymentData.map((data) => (
              <PaymentCardsContent
                {...data}
                key={data.planName}
                switchState={switchState}
                currency={currency}
                exchangeRateUSDToINR={exchangeRateUSDToINR}
                setIsLoading={setIsLoading}
              />
            ))}
          </BaseRow>
        </BaseSpin>
      </BaseCol>

      {isLoading && (
        <div style={{ position: 'fixed', inset: '0', backdropFilter: 'blur(2px)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '28px 0',
              height: '100%',
            }}
          >
            <BaseSpin size="large" />
          </div>
        </div>
      )}
    </BaseRow>
  );

  return isTablet ? content : <BaseCard>{content}</BaseCard>;
};
