import React, { useContext, useEffect, useState } from 'react';
import { CheckoutModal } from '../../PaymentPricing.styles';
import Title from 'antd/es/typography/Title';
import { useTranslation } from 'react-i18next';
import { SelectReposDropdown } from './selectReposDropdown/SelectReposDropdown';
import { useFeedback } from '@app/hooks/useFeedback';
import { cashfreeDoSubscription } from '@app/api/cashfree.api';
import { Flex, RadioChangeEvent } from 'antd';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { DashboardFooter } from '@app/components/profile/profileCard/profileFormNav/footer/Footer';
import { BaseRadio } from '@app/components/common/BaseRadio/BaseRadio';
import { PaymentContext } from '../../paymentContext/PaymentContext';
import { paymentSelector } from '@app/api/paymentSelector.ts';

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

    if (!isSubscriptionEnabled) {
      paymentSelector(priceID, checkedItems.join(','), currency).catch((err) => {
        console.error(err);
        notification.error({ message: `Failed: ${err}` });
        setIsLoading(false);
      });
      return;
    }

    cashfreeDoSubscription(priceID, checkedItems.join(','))
      .then((redirectUrl) => {
        location.href = redirectUrl;
      })
      .catch((err) => {
        console.error(err);
        notification.error({ message: `Failed: ${err}` });
      });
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
        title="Checkout"
        open={isCheckoutModelOpen}
        onOk={confirmPurchase}
        onCancel={() => setIsCheckoutModalOpen(false)}
        okText="Confirm Purchase"
        okButtonProps={{ disabled: checkedItems.length <= 0 }}
      >
        <Title level={4}>{t('checkout.orderSummary')}</Title>

        <table>
          <tbody>
            <tr>
              <td>{t('checkout.planName')}</td>
              <td>{planName}</td>
            </tr>
            <tr>
              <td>{t('checkout.price')}</td>
              <td>
                {getCurrencySymbol(currency)}
                {convertPrices(priceAmount)} {currency}
                {checkedItems.length > 1 ? ` x ${checkedItems.length} ` : ''}
              </td>
            </tr>
            {/* 
            <tr>
              <td>{t('checkout.recurring')}</td>
              <td>
                <BaseCheckbox
                  checked={isSubscriptionEnabled}
                  onChange={({ target }) => setIsSubscriptionEnabled(target.checked)}
                >
                  {isSubscriptionEnabled ? 'Enabled' : 'Disabled'}
                </BaseCheckbox>
              </td>
            </tr>

            <tr>
              <td>{t('checkout.billing')}</td>
              <td>{switchState ? 'Yearly' : 'Monthly'}</td>
            </tr>
            */}

            <tr>
              <td>{t('checkout.paymentType')}</td>
              <td>
                <BaseRadio.Group onChange={onPaymentTypeChange} value={paymentType}>
                  <BaseRadio value="monthly">{t('checkout.monthly')}</BaseRadio>
                  <BaseRadio value="yearly">{t('checkout.yearly')}</BaseRadio>
                </BaseRadio.Group>
              </td>
            </tr>

            <tr>
              <td>{t('checkout.select')}</td>
              <td>
                <SelectReposDropdown />
              </td>
            </tr>

            <tr>
              <td>{t('checkout.tax')}</td>
              <td>
                {getCurrencySymbol(currency)}
                {(convertPrices(priceAmount) * 0.0).toFixed(0)} {currency}
              </td>
            </tr>
          </tbody>

          <tfoot>
            <tr>
              <th>{t('checkout.total')}</th>
              <th>
                {getCurrencySymbol(currency)}
                {(convertPrices(priceAmount) * (checkedItems.length > 1 ? checkedItems.length : 1)).toFixed(0)}{' '}
                {currency}
              </th>
            </tr>
          </tfoot>
        </table>

        <DashboardFooter placement="Payment" />
      </CheckoutModal>
    </>
  );
};
