import React, { useContext, useEffect, useState } from 'react';
import { CheckoutModal, RadioGroupStyled } from '../../PaymentPricing.styles';
import { useTranslation } from 'react-i18next';
import { SelectReposDropdown } from './selectReposDropdown/SelectReposDropdown';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex, RadioChangeEvent } from 'antd';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { DashboardFooter } from '@app/components/profile/profileCard/profileFormNav/footer/Footer';
import { BaseRadio } from '@app/components/common/BaseRadio/BaseRadio';
import { PaymentContext } from '../../paymentContext/PaymentContext';
import { cashfreeStandardCheckout, cashfreeSubscriptionCheckout } from '@app/api/cashfree.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';

export const PlanCheckoutModal: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();

  const [isLoading, setIsLoading] = useState(false);

  const {
    isCheckoutModelOpen,
    setIsCheckoutModalOpen,
    checkedItems,
    planName,
    getCurrencySymbol,
    currency,
    convertPrices,
    priceAmount,
    priceID,
    isSubscriptionEnabled,
    switchState,
    setSwithState,
  } = useContext(PaymentContext);

  const [paymentType, setPaymentType] = useState('monthly');

  const onPaymentTypeChange = (event: RadioChangeEvent) => {
    const selectedType = event.target.value;
    setPaymentType(selectedType);
    setSwithState(selectedType === 'yearly');
  };

  const confirmPurchase = () => {
    setIsCheckoutModalOpen(false);
    setIsLoading(true);

    if (!priceID) {
      notification.error({ message: 'Invalid Subscription' });
      setIsLoading(false);
      return;
    }

    if (isSubscriptionEnabled) {
      cashfreeSubscriptionCheckout(priceID, checkedItems.join(','))
    } else {
      if (currency === "INR") {
        cashfreeStandardCheckout(priceID, checkedItems.join(","))
      } else {
        paypalStandardCheckout(priceID, checkedItems.join(","))
      }
    }
  };

  useEffect(() => {
    setPaymentType(switchState ? 'yearly' : 'monthly');
  }, [switchState]);

  useEffect(() => console.log(switchState), [switchState]);

  return (
    <>
      {isLoading && (
        <div style={{ position: 'fixed', inset: '0', backdropFilter: 'blur(2px)' }}>
          <Flex align="center" justify="center" style={{ height: '100vh', width: '100%' }}>
            <BaseSpin size="large" />
          </Flex>
        </div>
      )}

      <CheckoutModal
        title="Complete Your Purchase"
        open={isCheckoutModelOpen}
        onOk={confirmPurchase}
        onCancel={() => setIsCheckoutModalOpen(false)}
        okText="Confirm Purchase"
        okButtonProps={{ disabled: checkedItems.length <= 0 }}
      >
        <div className="checkout-section">
          <h3 className="section-title">Plan Details</h3>
          <div className="info-row">
            <span className="label">{t('checkout.planName')}</span>
            <span className="value">{planName}</span>
          </div>
          <div className="info-row">
            <span className="label">{t('checkout.price')}</span>
            <span className="value">
              {getCurrencySymbol(currency)}
              {convertPrices(priceAmount)} {currency}
              {checkedItems.length > 1 ? ` x ${checkedItems.length}` : ''}
            </span>
          </div>
        </div>

        <div className="checkout-section">
          <h3 className="section-title">Payment Options</h3>
          <div className="info-row">
            <span className="label">{t('checkout.paymentType')}</span>
            <RadioGroupStyled onChange={onPaymentTypeChange} value={paymentType}>
              <BaseRadio.Button value="monthly">{t('checkout.monthly')}</BaseRadio.Button>
              <BaseRadio.Button value="yearly">{t('checkout.yearly')}</BaseRadio.Button>
            </RadioGroupStyled>
          </div>
          <div className="info-row">
            <span className="label">{t('checkout.select')}</span>
            <SelectReposDropdown />
          </div>
        </div>

        <div className="total-section">
          <div className="info-row">
            <span className="label">{t('checkout.tax')}</span>
            <span className="value">
              {getCurrencySymbol(currency)}
              {(convertPrices(priceAmount) * 0.0).toFixed(0)} {currency}
            </span>
          </div>
          <div className="info-row">
            <span className="label" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
              {t('checkout.total')}
            </span>
            <span className="value" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
              {getCurrencySymbol(currency)}
              {(convertPrices(priceAmount) * (checkedItems.length > 1 ? checkedItems.length : 1)).toFixed(0)}{' '}
              {currency}
            </span>
          </div>
        </div>

        <DashboardFooter placement="Payment" />
      </CheckoutModal>
    </>
  );
};
