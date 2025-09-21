import { createContext } from 'react';

export interface PaymentContextProps {
  isCheckoutModelOpen: boolean;
  setIsCheckoutModalOpen: (prev: boolean) => void;
  checkedItems: string[];
  setCheckedItems: React.Dispatch<React.SetStateAction<string[]>>;
  planName: string;
  getCurrencySymbol: (prev: string) => string;
  currency: string;
  convertPrices: (prev: string) => number;
  priceAmount: string;
  priceID: string;
  switchState: boolean;
  setSwithState: (prev: boolean) => void;
  isSubscriptionEnabled: boolean;
  setIsSubscriptionEnabled: (prev: boolean) => void;
  handlePlanClick: () => void;
  className: string;
  subscribedPlan: string;
  privateFeature: string[];
  publicFeature: string[];
  additionalFeature: string[];
  selectedPlan: string;
  setSelectedPlan: (plan: string) => void;
}

const defaultPaymentContext: PaymentContextProps = {
  isCheckoutModelOpen: false,
  setIsCheckoutModalOpen: () => {},
  checkedItems: [],
  setCheckedItems: () => {},
  planName: '',
  getCurrencySymbol: (prev) => prev,
  currency: '',
  convertPrices: () => 0,
  priceAmount: '',
  priceID: '',
  switchState: false,
  setSwithState: () => {},
  isSubscriptionEnabled: false,
  setIsSubscriptionEnabled: () => {},
  handlePlanClick: () => {},
  className: '',
  subscribedPlan: '',
  privateFeature: [],
  publicFeature: [],
  additionalFeature: [],
  selectedPlan: '',
  setSelectedPlan: () => {},
};

export const PaymentContext = createContext<PaymentContextProps>(defaultPaymentContext);
