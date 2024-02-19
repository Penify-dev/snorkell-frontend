import { cashfreeDoPayment } from '@app/api/paymentCards.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import Title from 'antd/lib/typography/Title';
import { FC, useEffect, useRef, useState } from 'react';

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
}: PaymentContentProps) => {
  const paymentBtnRef = useRef<HTMLButtonElement>(null);

  const [btnMargin, setBtnMargin] = useState('auto');
  const [subscribedPlan, setSubscribedPlan] = useState('');
  const id = useAppSelector((state) => state.user?.user?.id);
  const getCurrencySumbol = () => {
    return currency === 'USD' ? '$' : '₹';
  };

  const convertPrices = (priceInUSDStr: string) => {
    const priceInUSD = parseInt(priceInUSDStr);
    const value = currency === 'USD' ? priceInUSD : priceInUSD * exchangeRateUSDToINR;
    return value.toFixed(0);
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

  const priceAmount = switchState
    ? productPaymentPerYear.planDiscountedAmountPerYear
    : productPaymentPerMonth.planAmountPerMonth;

  const handleSelectPlanClick = async () => {
    const priceID = switchState ? productPaymentPerYear.price_id_yearly : productPaymentPerMonth.price_id_monthly;

    if (priceID) {
      try {
        // eslint-disable-next-line no-console
        console.log('Selected Plan:', priceID);
        await cashfreeDoPayment(priceID);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error:', error);
      }
    }
  };

  return (
    <BaseCol span={24} md={12} xxl={8}>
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
                  {subscribedPlan === className ? 'Active Plan' : 'Select Plan'}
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
