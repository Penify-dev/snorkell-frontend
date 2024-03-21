import React from 'react';
import { PricingCard } from '../../PaymentPricing.styles';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import Title from 'antd/es/typography/Title';

type PlanPricingCardProps = {
  planName: string;
  getCurrencySymbol: (prev: string) => string;
  currency: string;
  convertPrices: (prev: string) => number;
  priceAmount: string;
  switchState: boolean;
  handlePlanClick: () => void;
  className: string;
  subscribedPlan: string;
  privateFeature: string[];
  publicFeature: string[];
  additionalFeature: string[];
};

export const PlanPricingCard: React.FC<PlanPricingCardProps> = ({
  planName,
  getCurrencySymbol,
  currency,
  convertPrices,
  priceAmount,
  switchState,
  handlePlanClick,
  className,
  subscribedPlan,
  privateFeature,
  publicFeature,
  additionalFeature,
}) => {
  return (
    <PricingCard>
      <Title level={5}>{planName}</Title>

      <>
        {planName !== 'Elite' ? (
          <p className="price-amount">
            <strong>
              {getCurrencySymbol(currency)}
              {convertPrices(priceAmount)}
            </strong>

            <span> / {switchState ? 'year' : 'month'}</span>
          </p>
        ) : (
          <p className="elite-plan mb">Contact Us for details</p>
        )}
      </>

      <>
        {planName !== 'Elite' ? (
          <BaseButton
            onClick={handlePlanClick}
            className={`${className} ${subscribedPlan === className ? 'active-plan' : ''}`}
            style={{ marginTop: '.75rem' }}
          >
            {subscribedPlan === className ? 'Active Plan' : 'Checkout'}
          </BaseButton>
        ) : null}
      </>

      {planName !== 'Elite' ? (
        <>
          <div className="mini-wrap mt">
            {privateFeature.length > 0 ? <Title level={3}>Private Repository</Title> : null}

            <ul>
              {privateFeature.map((data: string, index: number) => (
                <li key={index}>✔ {data}</li>
              ))}
            </ul>
          </div>

          <div className="mini-wrap">
            {publicFeature.length > 0 ? <Title level={3}>Public Repository</Title> : null}

            <ul>
              {publicFeature.map((data: string, index: number) => (
                <li key={index}>✔ {data}</li>
              ))}
            </ul>
          </div>
        </>
      ) : null}

      <div className="mini-wrap">
        <ul>
          {additionalFeature.map((data: string, index: number) => (
            <li key={index} className={`${planName === 'Elite' ? 'add-space' : ''}`}>
              ✔ {data}
            </li>
          ))}
        </ul>
      </div>
    </PricingCard>
  );
};
