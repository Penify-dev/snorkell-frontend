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
import { useAppSelector } from '@app/hooks/reduxHooks';

export const PaymentPricing = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const { t } = useTranslation();
  const { isTablet } = useResponsive();
  const user = useAppSelector((state) => state.user?.user);

  const [currency, setCurrency] = useState(searchParams.get('currency') || 'INR');
  const [switchState, setSwithState] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('freemium-plan');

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

  // Initialize selectedPlan based on user's current plan type
  useEffect(() => {
    if (user?.planType) {
      const planMapping: { [key: string]: string } = {
        'FREE': 'freemium-plan',
        'FREEMIUM': 'freemium-plan',
        'PREMIUM': 'basic-plan',
        'PRO': 'pro-plan',
        'ELITE': 'elite-plan'
      };
      
      const mappedPlan = planMapping[user.planType.toUpperCase()] || 'freemium-plan';
      setSelectedPlan(mappedPlan);
    }
  }, [user?.planType]);

  const content = (
    <BaseRow gutter={[24, 24]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('common.subscription')}</BaseForm.Title>

        <Flex align="center" justify="space-between" wrap="wrap" gap={16} style={{ margin: '1rem 0' }}>
          <PaymentSwitcher>
            <span className={!switchState ? 'active' : ''}>{t('time.monthly')}</span>
            <BaseSwitch checked={switchState} onChange={() => setSwithState(!switchState)} />
            <span className={switchState ? 'active' : ''}>{t('time.annually')}(10% off)</span>
          </PaymentSwitcher>

          <BaseDropdown
            menu={{ items: currencySetterItems, onClick: handleMenuClick }}
            trigger={['click']}
            placement="bottomLeft"
          >
            <BaseButton size="small">
              {t('common.currency')} - {currency} <DownOutlined />
            </BaseButton>
          </BaseDropdown>
        </Flex>
      </BaseCol>

      <BaseCol span={24}>
        <BaseRow gutter={[16, 16]}>
          {pricingData.map((items) => (
            <PaymentPricingContent
              {...items}
              key={items.planName}
              switchState={switchState}
              setSwithState={setSwithState}
              currency={currency}
              exchangeRateUSDToINR={exchangeRateUSDToINR}
              selectedPlan={selectedPlan}
              setSelectedPlan={setSelectedPlan}
            />
          ))}
        </BaseRow>
      </BaseCol>
    </BaseRow>
  );

  return isTablet ? content : <BaseCard>{content}</BaseCard>;
};
