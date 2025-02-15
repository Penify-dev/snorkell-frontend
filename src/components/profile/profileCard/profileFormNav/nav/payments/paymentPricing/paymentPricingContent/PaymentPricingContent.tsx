import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PlanPricingCard } from './planPricingCard/PlanPricingCard';
import { PlanCheckoutModal } from './planCheckoutModal/PlanCheckoutModal';
import { PaymentContext } from '../paymentContext/PaymentContext';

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
  setSwithState: (prev: boolean) => void;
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
  setSwithState,
  currency,
  exchangeRateUSDToINR,
}) => {
  const [isCheckoutModelOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [isSubscriptionEnabled, setIsSubscriptionEnabled] = useState<boolean>(false);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [subscribedPlan, setSubscribedPlan] = useState('freemium-plan');

  const [params] = useSearchParams();
  const redirectToPayment = params.get('accept_payment');
  const planNameFromUrl = params.get('plan_name') || 'Pro';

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
    const openCheckoutModel = ['Premium', 'Pro'].indexOf(planName) >= 0;
    console.log('handlePlanClick', planName, openCheckoutModel);
    setIsCheckoutModalOpen(openCheckoutModel);
  };

  const id = useAppSelector((state) => state.user?.user?.id);

  useEffect(() => {
    if (id) {
      setSubscribedPlan('freemium-plan');
    }
  }, [id]);

  useEffect(() => {
    const openCheckoutModel = planNameFromUrl === planName;
    if (openCheckoutModel && redirectToPayment) {
      setIsCheckoutModalOpen(true);
    }
  }, [redirectToPayment]);

  const providerValues = {
    isCheckoutModelOpen,
    setIsCheckoutModalOpen,
    checkedItems,
    setCheckedItems,
    planName,
    getCurrencySymbol,
    currency,
    convertPrices,
    priceAmount,
    priceID,
    switchState,
    setSwithState,
    isSubscriptionEnabled,
    setIsSubscriptionEnabled,
    handlePlanClick,
    className,
    subscribedPlan,
    privateFeature,
    publicFeature,
    additionalFeature,
  };

  return (
    <PaymentContext.Provider value={{ ...providerValues }}>
      <BaseCol span={24} md={12} xxl={8}>
        <PlanCheckoutModal />
        <PlanPricingCard />
      </BaseCol>
    </PaymentContext.Provider>
  );
};
