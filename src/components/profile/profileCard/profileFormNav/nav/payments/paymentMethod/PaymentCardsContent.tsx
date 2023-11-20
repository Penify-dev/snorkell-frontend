import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { readToken } from '@app/services/localStorage.service';
import Title from 'antd/lib/typography/Title';
import { FC, useEffect, useRef, useState } from 'react';

type PaymentContentProps = {
  className: string;
  planName: string;
  planAmountPerMonth: string;
  planAmountPerYear: string;
  planTotalAmountPerYear: string;
  privateFeature: string[];
  publicFeature: string[];
  price_ids: {
    price_id_monthly: string;
    price_id_yearly: string;
  };
  switchState: boolean;
};

export const PaymentCardsContent: FC<PaymentContentProps> = ({
  className,
  planName,
  planAmountPerMonth,
  planAmountPerYear,

  privateFeature,
  publicFeature,
  price_ids,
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

  const selectPlanBtnAction = (priceID: string) => {
    if (readToken()) {
      window.open(
        ` ${process.env.REACT_APP_BASE_URL}/create-checkout-session?product_price_id=${priceID}&auth=${readToken()}`,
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
              <Title level={2}>{switchState ? planAmountPerYear : planAmountPerMonth}</Title>
              <p>pay per {switchState ? 'year' : 'month'}</p>
            </div>

            <BaseButton
              ref={paymentBtnRef}
              style={{ margin: `0px ${btnMargin}` }}
              className={subscribedPlan === className ? 'active-plan' : ''}
              onClick={() => price_ids.price_id_monthly && selectPlanBtnAction(price_ids.price_id_monthly)}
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
