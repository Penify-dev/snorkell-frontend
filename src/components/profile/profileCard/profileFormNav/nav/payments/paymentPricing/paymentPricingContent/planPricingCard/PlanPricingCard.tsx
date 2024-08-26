import React, { useContext } from 'react';
import { PricingCard } from '../../PaymentPricing.styles';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import Title from 'antd/es/typography/Title';
import { PaymentContext } from '../../paymentContext/PaymentContext';

export const PlanPricingCard: React.FC = () => {
  const {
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
  } = useContext(PaymentContext);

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
                <li key={index}>{data}</li>
              ))}
            </ul>
          </div>
          {publicFeature.length > 0 ?(
          <div className="mini-wrap">
            <Title level={3}>Public Repository</Title>

            <ul>
              {publicFeature.map((data: string, index: number) => (
                <li key={index}>{data}</li>
              ))}
            </ul>
          </div>): null}
        </>
      ) : null}

      <div className="mini-wrap">
        <ul>
          {additionalFeature.map((data: string, index: number) => (
            <li key={index} className={`${planName === 'Elite' ? 'add-space' : ''}`}>
              {data}
            </li>
          ))}
        </ul>
      </div>
    </PricingCard>
  );
};
