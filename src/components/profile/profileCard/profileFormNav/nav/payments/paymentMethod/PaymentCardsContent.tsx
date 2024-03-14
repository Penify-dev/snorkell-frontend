import { cashfreeDoPayment, cashfreeDoSubscription } from '@app/api/paymentCards.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { useAppSelector } from '@app/hooks/reduxHooks';
import Title from 'antd/lib/typography/Title';
import { FC, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PaymentRepoDropdown } from './PaymentRepoDropdown';
import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';
import { Checkbox } from 'antd';
import { notification } from 'antd';
import { ApiErrorData } from '@app/api/http.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';

type ProductPaymentPerMonth = {
  planAmountPerMonth: string;
  price_id_monthly: string;
};

type ProductPaymentPerYear = {
  planAmountPerYear: string;
  planDiscountedAmountPerYear: string;
  price_id_yearly: string;
};

type PaymentContentProps = {
  className: string;
  planName: string;
  privateFeature: string[];
  publicFeature: string[];
  additionalFeature: string[];
  productPaymentPerMonth: ProductPaymentPerMonth;
  productPaymentPerYear: ProductPaymentPerYear;
  switchState: boolean;
  priceType: string;
  currency: string;
  exchangeRateUSDToINR: number;
  setIsLoading: (prev: boolean) => void;
};

export const PaymentCardsContent: FC<PaymentContentProps> = ({
  className,
  planName,
  privateFeature,
  publicFeature,
  additionalFeature,
  productPaymentPerMonth,
  productPaymentPerYear,
  switchState,
  priceType,
  currency,
  exchangeRateUSDToINR,
  setIsLoading,
}: PaymentContentProps) => {
  const { t } = useTranslation();
  const paymentBtnRef = useRef<HTMLButtonElement>(null);
  const [isCheckoutModelOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [isSubscriptionEnabled, setIsSubscriptionEnabled] = useState<boolean>(false);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);

  const [btnMargin, setBtnMargin] = useState('auto');
  const [subscribedPlan, setSubscribedPlan] = useState('');
  const id = useAppSelector((state) => state.user?.user?.id);
  const getCurrencySumbol = () => {
    return currency === 'USD' ? '$' : '₹';
  };

  const convertPrices = (priceInUSDStr: string): number => {
    const priceInUSD = parseInt(priceInUSDStr);
    const value = currency === 'USD' ? priceInUSD : priceInUSD * exchangeRateUSDToINR;
    return parseInt(value.toFixed(0));
  };

  useEffect(() => {
    const updateMargin = () => {
      if (paymentBtnRef.current) {
        setBtnMargin(paymentBtnRef.current.offsetTop > 90 ? 'auto' : '0px');
      }
    };

    updateMargin();
    window.addEventListener('resize', updateMargin);

    return () => window.removeEventListener('resize', updateMargin);
  }, []);

  useEffect(() => {
    if (id) {
      setSubscribedPlan('freemium-plan');
    }
  }, [id]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await getGitAppUsage();
        setRepoList(responseData.filter((resp) => resp.plan_type === 'FREE'));
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const priceAmount = switchState
    ? productPaymentPerYear.planDiscountedAmountPerYear
    : productPaymentPerMonth.planAmountPerMonth;

  const handleSelectPlanClick = async () => {
    const nonPayments = new Set(['Freemium', 'Elite']);
    if (nonPayments.has(planName)) {
      setIsCheckoutModalOpen(false);
      return;
    }
    setIsCheckoutModalOpen(true);
    // const priceID = switchState ? productPaymentPerYear.price_id_yearly : productPaymentPerMonth.price_id_monthly;

    // if (priceID) {
    //   try {
    //     // eslint-disable-next-line no-console
    //     console.log('Selected Plan:', priceID);
    //     await cashfreeDoPayment(priceID);
    //   } catch (error) {
    //     // eslint-disable-next-line no-console
    //     console.error('Error:', error);
    //   }
    // }
  };

  const confirmPurchase = async () => {
    setIsLoading(true);
    setIsCheckoutModalOpen(false);
    const priceID = switchState ? productPaymentPerYear.price_id_yearly : productPaymentPerMonth.price_id_monthly;

    if (!priceID) {
      notification.error({ message: `Invalid Subscription` });
      setIsLoading(false);
      return;
    }
    if (!isSubscriptionEnabled) {
      cashfreeDoPayment(priceID, checkedItems.join(',')).catch((error: ApiErrorData) => {
        // eslint-disable-next-line no-console
        console.error('Error:', error);
        notification.error({ message: `Failed:  ${error.message}` });
        setIsLoading(false);
      });
      return;
    }
    cashfreeDoSubscription(priceID, checkedItems.join(','))
      .then((redirectUrlForPayment) => {
        window.location.href = redirectUrlForPayment;
      })
      .catch((error: ApiErrorData) => {
        // eslint-disable-next-line no-console
        console.error('Error:', error);
        notification.error({ message: `Failed:  ${error.message}` });
      });
  };

  return (
    <BaseCol span={24} md={12} xxl={8}>
      {/* <BaseButton type="primary" onClick={() => setIsCheckoutModalOpen(true)}>
        {t('modals.open')}
      </BaseButton> */}
      <BaseModal
        title="Checkout"
        open={isCheckoutModelOpen}
        onOk={() => confirmPurchase()}
        onCancel={() => setIsCheckoutModalOpen(false)}
        okText="Confirm Purchase"
        okButtonProps={{ disabled: checkedItems.length <= 0 }}
      >
        <div>
          <Title level={4}>Order Summary</Title>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Plan Name</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{planName}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Price</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {getCurrencySumbol()}
                  {convertPrices(priceAmount)} {currency}
                  {checkedItems.length > 1 ? ` x ${checkedItems.length} ` : ''}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Monthly Payment</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <Checkbox
                    checked={isSubscriptionEnabled}
                    onChange={(e) => setIsSubscriptionEnabled(e.target.checked)}
                  >
                    {' '}
                    {isSubscriptionEnabled ? 'Enabled' : 'Disabled'}
                  </Checkbox>
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Select repositories</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <PaymentRepoDropdown
                    checkedItems={checkedItems}
                    repoList={repoList}
                    setCheckedItems={setCheckedItems}
                  />
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Billing Cycle</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{switchState ? 'Yearly' : 'Monthly'}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>Tax (0%)</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {getCurrencySumbol()}
                  {(convertPrices(priceAmount) * 0.0).toFixed(0)} {currency}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <strong>Total</strong>
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <strong>
                    {getCurrencySumbol()}
                    {(convertPrices(priceAmount) * (checkedItems.length > 1 ? checkedItems.length : 1)).toFixed(0)}{' '}
                    {currency}
                  </strong>
                </td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: '20px', fontSize: '10px' }}>
            By proceeding, you agree to our{' '}
            <a href="https://production-gateway.snorkell.ai/api/toc" target="_blank" rel="noreferrer">
              {' '}
              Terms of Service
            </a>
            {','}
            <a href="https://production-gateway.snorkell.ai/api/toc#fees-and-pricing" target="_blank" rel="noreferrer">
              {' '}
              Pricing Policy
            </a>
            {','}
            <a href="https://production-gateway.snorkell.ai/api/refund-policy" target="_blank" rel="noreferrer">
              {' '}
              Refunds Policy
            </a>{' '}
            and acknowledge our{' '}
            <a href="https://production-gateway.snorkell.ai/api/privacy-policy" target="_blank" rel="noreferrer">
              {' '}
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </BaseModal>
      <BaseCard className={className}>
        <div>
          <Title level={5}>{planName}</Title>
          <div className="flex-center">
            {planName != 'Elite' ? (
              <div>
                <Title level={2}>
                  {getCurrencySumbol()}
                  {convertPrices(priceAmount)}
                </Title>
                <p>pay per {switchState ? 'year' : 'month'}</p>
                {/* {planName != 'Elite' ? <p>pay per {switchState ? 'year' : 'month'}</p> : null} */}
              </div>
            ) : (
              <div className="elite-payment">{priceAmount}</div>
            )}

            {planName != 'ELite' ? (
              <div>
                <BaseButton
                  ref={paymentBtnRef}
                  style={{ margin: `0px ${btnMargin}` }}
                  className={subscribedPlan === className ? 'active-plan' : ''}
                  onClick={handleSelectPlanClick}
                >
                  {subscribedPlan === className ? 'Active Plan' : 'Checkout'}
                </BaseButton>
              </div>
            ) : null}
          </div>
        </div>

        <hr />
        {privateFeature.length > 0 ? <Title level={3}>Private Repository</Title> : null}

        <ul>
          {privateFeature.map((data: string, index: number) => (
            <li key={index}>✔ {data}</li>
          ))}
        </ul>

        {privateFeature.length > 0 ? <hr /> : null}

        {privateFeature.length > 0 ? <Title level={3}>Public Repository</Title> : null}

        <ul>
          {publicFeature.map((data: string, index: number) => (
            <li key={index}>✔ {data}</li>
          ))}
        </ul>
        {publicFeature.length > 0 ? <hr /> : null}
        <ul>
          {additionalFeature.map((data: string, index: number) => (
            <li key={index}>✔ {data}</li>
          ))}
        </ul>
      </BaseCard>
    </BaseCol>
  );
};
