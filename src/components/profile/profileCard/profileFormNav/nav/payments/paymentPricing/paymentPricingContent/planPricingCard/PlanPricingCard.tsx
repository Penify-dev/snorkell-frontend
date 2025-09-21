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
    selectedPlan,
    setSelectedPlan,
  } = useContext(PaymentContext);

  const handleCardClick = () => {
    if (!isActiveSubscription) {
      setSelectedPlan(className);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event
    if (isActiveSubscription) {
      // Do nothing for active plan
      return;
    }
    if (isSelected) {
      // If selected, trigger purchase
      handlePlanClick();
    } else {
      // If not selected, select the plan first
      setSelectedPlan(className);
    }
  };

  const isSelected = selectedPlan === className;
  const isActiveSubscription = subscribedPlan === className;

  return (
    <PricingCard 
      onClick={handleCardClick}
      className={`${isSelected ? 'selected-plan' : ''} ${isActiveSubscription ? 'active-subscription' : ''}`}
      style={{ cursor: isActiveSubscription ? 'default' : 'pointer' }}
    >
      <Title level={5}>
        {planName}
      </Title>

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
            onClick={handleButtonClick}
            className={`${className} ${isActiveSubscription ? 'active-plan' : ''} ${isSelected ? 'selected-plan' : ''}`}
            style={{ 
              marginTop: '.75rem',
              cursor: isActiveSubscription ? 'default' : 'pointer'
            }}
            disabled={isActiveSubscription}
          >
            {isActiveSubscription ? 'Active Plan' : isSelected ? 'Buy' : 'Select Plan'}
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
