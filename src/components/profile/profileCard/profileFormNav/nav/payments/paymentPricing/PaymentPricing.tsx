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
import { DownOutlined, ManOutlined, WomanOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import pricingData from './payment.json';
import { PaymentPricingContent } from './paymentPricingContent/PaymentPricingContent';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseSelect, Option } from '@app/components/common/selects/BaseSelect/BaseSelect';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';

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
  }, []);

  useEffect(() => {
    const storedCurrency = localStorage.getItem('userCurrency');
    console.log('storedCurrency', storedCurrency);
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
        <BaseButtonsForm.Item>
          <BaseButtonsForm.Title>{t('common.subscription')}</BaseButtonsForm.Title>
        </BaseButtonsForm.Item>
        <BaseButtonsForm.Item>
        <Flex align="center" justify="center" wrap="wrap" gap={24} style={{ margin: '1.5rem 0' }}>
        
          <PaymentSwitcher>
            <span className={!switchState ? 'active' : ''}>{t('time.monthly')}</span>
            <BaseSwitch checked={switchState} onChange={() => setSwithState(!switchState)} />
            <span className={switchState ? 'active' : ''}>{t('time.annually')}(10% discount)</span>
          </PaymentSwitcher>
          
          {/* <BaseSelect placeholder="Choose your gender">
            <Option value="male">
              <BaseSpace align="center">
                <ManOutlined />
                {t('forms.stepFormLabels.male')}
              </BaseSpace>
            </Option>
            <Option value="female">
              <BaseSpace align="center">
                <WomanOutlined />
                {t('forms.stepFormLabels.female')}
              </BaseSpace>
            </Option>
          </BaseSelect> */}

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
        </BaseButtonsForm.Item>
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
