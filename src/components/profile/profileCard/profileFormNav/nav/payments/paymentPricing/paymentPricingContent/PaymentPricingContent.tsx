import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useAppSelector } from '@app/hooks/reduxHooks';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PlanPricingCard } from './planPricingCard/PlanPricingCard';
import { PlanCheckoutModal } from './planCheckoutModal/PlanCheckoutModal';
import { PaymentContext } from '../paymentContext/PaymentContext';
import { getCurrencySymbol } from '@app/utils/utils';
import { cashfreeStandardCheckout } from '@app/api/cashfree.api';
import { paypalStandardCheckout } from '@app/api/paypal.api';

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
  selectedPlan: string;
  setSelectedPlan: (plan: string) => void;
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
  selectedPlan,
  setSelectedPlan,
}) => {
  const [isCheckoutModelOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [isSubscriptionEnabled, setIsSubscriptionEnabled] = useState<boolean>(false);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [subscribedPlan, setSubscribedPlan] = useState('freemium-plan');

  const [params] = useSearchParams();
  const redirectToPayment = params.get('accept_payment');
  const planNameFromUrl = params.get('plan_name') || 'Pro';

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
    if (currency === "INR") {
      cashfreeStandardCheckout(priceID, checkedItems.join(","))
    } else {
      paypalStandardCheckout(priceID, checkedItems.join(","))
    }
  };

  const user = useAppSelector((state) => state.user?.user);

  useEffect(() => {
    if (user?.planType) {
      // Map the user's planType to the corresponding className
      const planMapping: { [key: string]: string } = {
        'FREE': 'freemium-plan',
        'FREEMIUM': 'freemium-plan',
        'PREMIUM': 'basic-plan',
        'PRO': 'pro-plan',
        'ELITE': 'elite-plan'
      };
      
      const mappedPlan = planMapping[user.planType.toUpperCase()] || 'freemium-plan';
      console.log('User plan type:', user.planType, 'Mapped to:', mappedPlan);
      setSubscribedPlan(mappedPlan);
    } else {
      console.log('No user plan type found, defaulting to freemium-plan');
      setSubscribedPlan('freemium-plan');
    }
  }, [user?.planType]);

  useEffect(() => {
    const openCheckoutModel = planNameFromUrl === planName;
    if (openCheckoutModel && redirectToPayment) {
      setIsCheckoutModalOpen(true);
    }
  }, [redirectToPayment, planNameFromUrl, planName]);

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
    selectedPlan,
    setSelectedPlan,
  };

  return (
    <PaymentContext.Provider value={{ ...providerValues }}>
      <BaseCol span={24} sm={12} md={8} lg={8}>
        <PlanCheckoutModal />
        <PlanPricingCard />
      </BaseCol>
    </PaymentContext.Provider>
  );
};
