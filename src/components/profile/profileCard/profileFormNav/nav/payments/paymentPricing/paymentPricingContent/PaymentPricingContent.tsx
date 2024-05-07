import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PlanPricingCard } from './planPricingCard/PlanPricingCard';
import { PlanCheckoutModal } from './planCheckoutModal/PlanCheckoutModal';

type ProductPayPerMonthType = {
  planAmountPerMonth: string;
  price_id_monthly: string;
};

type ProductPayPerYearType = {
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
  productPaymentPerMonth: ProductPayPerMonthType;
  productPaymentPerYear: ProductPayPerYearType;
  switchState: boolean;
  currency: string;
  exchangeRateUSDToINR: number;
};

export const PaymentPricingContent: React.FC<PaymentContentProps> = ({
  className,
  planName,
  privateFeature,
  publicFeature,
  additionalFeature,
  productPaymentPerMonth,
  productPaymentPerYear,
  switchState,
  currency,
  exchangeRateUSDToINR,
}) => {
  const [isCheckoutModelOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [isSubscriptionEnabled, setIsSubscriptionEnabled] = useState<boolean>(false);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [subscribedPlan, setSubscribedPlan] = useState('freemium-plan');

  const [params] = useSearchParams();
  const redirectToPayment = params.get('accept_payment');

  const getCurrencySymbol = (currency: string) => (currency === 'USD' ? '$' : '₹');

  const convertPrices = (priceInUSDStr: string): number => {
    const priceInUSD = parseInt(priceInUSDStr);
    const priceInINR = priceInUSD * exchangeRateUSDToINR;

    const value = currency === 'USD' ? priceInUSD : priceInINR;
    return parseInt(value.toFixed(0));
  };

  const priceAmount = switchState
    ? productPaymentPerYear.planDiscountedAmountPerYear
    : productPaymentPerMonth.planAmountPerMonth;

  const priceID = switchState ? productPaymentPerYear.price_id_yearly : productPaymentPerMonth.price_id_monthly;

  const handlePlanClick = () => {
    setIsCheckoutModalOpen(planName === 'Basic');
  };

  const id = useAppSelector((state) => state.user?.user?.id);

  useEffect(() => {
    if (id) {
      setSubscribedPlan('freemium-plan');
    }
  }, [id]);

  useEffect(() => {
    if (planName === 'Basic' && redirectToPayment) {
      setIsCheckoutModalOpen(true);
    }
  }, [redirectToPayment]);

  return (
    <BaseCol span={24} md={12} xxl={8}>
      <PlanCheckoutModal
        isCheckoutModelOpen={isCheckoutModelOpen}
        setIsCheckoutModalOpen={setIsCheckoutModalOpen}
        checkedItems={checkedItems}
        setCheckedItems={setCheckedItems}
        planName={planName}
        getCurrencySymbol={getCurrencySymbol}
        currency={currency}
        convertPrices={convertPrices}
        priceAmount={priceAmount}
        priceID={priceID}
        switchState={switchState}
        isSubscriptionEnabled={isSubscriptionEnabled}
        setIsSubscriptionEnabled={setIsSubscriptionEnabled}
      />

      <PlanPricingCard
        planName={planName}
        getCurrencySymbol={getCurrencySymbol}
        currency={currency}
        convertPrices={convertPrices}
        priceAmount={priceAmount}
        switchState={switchState}
        handlePlanClick={handlePlanClick}
        className={className}
        subscribedPlan={subscribedPlan}
        privateFeature={privateFeature}
        publicFeature={publicFeature}
        additionalFeature={additionalFeature}
      />
    </BaseCol>
  );
};
