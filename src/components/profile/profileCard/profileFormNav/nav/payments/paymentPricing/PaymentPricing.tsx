import { exchangeRateApi, getLocationApi } from '@app/api/analytics.api';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useResponsive } from '@app/hooks/useResponsive';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { PaymentSwitcher } from './PaymentPricing.styles';
import { BaseSwitch } from '@app/components/common/BaseSwitch/BaseSwitch';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseDropdown } from '@app/components/common/BaseDropdown/BaseDropdown';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { DownOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import pricingData from './payment.json';
import { PaymentPricingContent } from './paymentPricingContent/PaymentPricingContent';
import { getPlanPrice, PlanTypes } from '@app/api/payment.api';

/**
 * React functional component that renders payment pricing information based on user location, currency preference, and pricing data.
 * @returns {JSX.Element} - The rendered JSX element representing the payment pricing section.
 */
export const PaymentPricing = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const { t } = useTranslation();
  const { isTablet } = useResponsive();

  const [currency, setCurrency] = useState(searchParams.get('currency') || 'INR');
  const [switchState, setSwithState] = useState(false);

  const [exchangeRateUSDToINR, setExchangeRateUSDToINR] = useState(83);

  const handleMenuClick = (e: { key: string }) => {
    setCurrency(e.key);
    localStorage.setItem('userCurrency', e.key);
  };

  const currencySetterItems = [
    { key: 'USD', label: 'USD' },
    { key: 'INR', label: 'INR' },
  ];

  useEffect(() => {
    exchangeRateApi()
      .then((data) => {
        setExchangeRateUSDToINR(data);
      })
      .catch((err) => {
        setExchangeRateUSDToINR(83);
        console.error('Unable to find exchange rate: ', err);
      });
    
      getPlanPrice()
      .then((data: PlanTypes) => {
        pricingData.forEach((item) => {
          
          const monthKey = item.productPaymentPerMonth.price_id_monthly;
          const yearKey = item.productPaymentPerYear.price_id_yearly;
          if (!monthKey || !yearKey) {
            return;
          }
          item.productPaymentPerMonth.planAmountPerMonth = data[monthKey].amount + "";
          item.productPaymentPerYear.planAmountPerYear = data[yearKey].amount+"";
        }
        );
      })
  }, []);

  useEffect(() => {
    const storedCurrency = localStorage.getItem('userCurrency');
    if (storedCurrency) {
      setCurrency(storedCurrency);
    } else {
      getLocationApi()
        .then((data) => {
          setCurrency(data.currency_code);
          localStorage.setItem('userCurrency', data.currency_code);
        })
        .catch((err) => {
          console.error('Unable to get location: ', err);
        });
    }
  }, []);

  const content = (
    <BaseRow gutter={[32, 32]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('common.subscription')}</BaseForm.Title>

        <Flex align="center" justify="center" wrap="wrap" gap={24} style={{ margin: '1.5rem 0' }}>
          <PaymentSwitcher>
            <span className={!switchState ? 'active' : ''}>{t('time.monthly')}</span>
            <BaseSwitch checked={switchState} onChange={() => setSwithState(!switchState)} />
            <span className={switchState ? 'active' : ''}>{t('time.annually')}(10% discount)</span>
          </PaymentSwitcher>

          <BaseDropdown
            menu={{ items: currencySetterItems, onClick: handleMenuClick }}
            trigger={['click']}
            placement="bottomLeft"
          >
            <BaseButton>
              {t('common.currency')} - {currency} <DownOutlined />
            </BaseButton>
          </BaseDropdown>
        </Flex>
      </BaseCol>

      <BaseCol span={24}>
        <BaseRow gutter={[24, 24]}>
          {pricingData.map((items) => (
            <PaymentPricingContent
              {...items}
              key={items.planName}
              switchState={switchState}
              setSwithState={setSwithState}
              currency={currency}
              exchangeRateUSDToINR={exchangeRateUSDToINR}
            />
          ))}
        </BaseRow>
      </BaseCol>
    </BaseRow>
  );

  return isTablet ? content : <BaseCard>{content}</BaseCard>;
};
