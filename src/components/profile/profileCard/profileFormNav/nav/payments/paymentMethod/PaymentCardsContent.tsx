import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { readToken } from '@app/services/localStorage.service';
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
  productPaymentPerMonth: ProductPaymentPerMonth;
  productPaymentPerYear: ProductPaymentPerYear;
  switchState: boolean;
};

export const PaymentCardsContent: FC<PaymentContentProps> = ({
  className,
  planName,
  privateFeature,
  publicFeature,
  productPaymentPerMonth,
  productPaymentPerYear,
  switchState,
}: PaymentContentProps) => {
  const paymentBtnRef = useRef<HTMLButtonElement>(null);

  const [btnMargin, setBtnMargin] = useState('auto');
  const [subscribedPlan, setSubscribedPlan] = useState('');
  const id = useAppSelector((state) => state.user?.user?.id);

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

  const handleSelectPlanClick = () => {
    const priceID = switchState ? productPaymentPerYear.price_id_yearly : productPaymentPerMonth.price_id_monthly;

    if (priceID && readToken) {
      const payment_API_URL = `${process.env.REACT_APP_BASE_URL}/stripe/create-checkout-session`;
      window.open(
        `${payment_API_URL}?product_price_id=${priceID}&token=${readToken()}`,
        '_blank',
        'noopener,noreferrer',
      );
    }
  };

  return (
    <BaseCol span={24} md={12} xxl={8}>
      <BaseCard className={className}>
        <div>
          <Title level={5}>{planName}</Title>
          <div className="flex-center">
            <div>
              <Title level={2}>{priceAmount}</Title>
              <p>pay per {switchState ? 'year' : 'month'}</p>
            </div>

            <BaseButton
              ref={paymentBtnRef}
              style={{ margin: `0px ${btnMargin}` }}
              className={subscribedPlan === className ? 'active-plan' : ''}
              onClick={handleSelectPlanClick}
            >
              {subscribedPlan === className ? 'Active Plan' : 'Select Plan'}
            </BaseButton>
          </div>
        </div>

        <hr />

        <Title level={3}>Private Repository</Title>

        <ul>
          {privateFeature.map((data: string, index: number) => (
            <li key={index}>✔ {data}</li>
          ))}
        </ul>

        <hr />

        <Title level={3}>Public Repository</Title>

        <ul>
          {publicFeature.map((data: string, index: number) => (
            <li key={index}>✔ {data}</li>
          ))}
        </ul>

        <hr />

        <ul>
          <li>✔ 20 questions in vscode plugin/day</li>
        </ul>
      </BaseCard>
    </BaseCol>
  );
};
