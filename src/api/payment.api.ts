import { cardThemes } from '@app/constants/cardThemes';
import { PaymentCard } from '@app/interfaces/interfaces';
import { readToken } from '@app/services/localStorage.service';
import httpApi from './http.api';

export interface PaymentHistoryTypes {
  created_at: number;
  order_amount: number;
  order_currency: string;
  order_id: string;
  status: string;
}

export interface PlanOption {
  amount: number;
}

export interface PlanTypes {
  [key: string]: PlanOption; // For any additional plans that might be added in the future
}

export const getPaymentHistory = (): Promise<PaymentHistoryTypes[]> =>
  httpApi.get<PaymentHistoryTypes[]>(`/transactions`).then(({ data }) => data);


export const getPlanPrice = (): Promise<PlanTypes> =>
  httpApi.get<PlanTypes>(`/v1/analytics/pricePlan`).then(({ data }) => data);


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const getPaymentCards = (id: number): Promise<PaymentCard[]> =>
  new Promise((res) =>
    setTimeout(
      () =>
        res([
          {
            name: 'Dean James',
            cvc: '144',
            expiry: '11/24',
            number: '4255 2003 0168 9006',
            focused: '',
            background: cardThemes[0].background,
            isEdit: false,
          },
          {
            name: 'Walker Alan',
            cvc: '179',
            expiry: '05/23',
            number: '5245 0017 2000 0164',
            focused: '',
            background: cardThemes[3].background,
            isEdit: false,
          },
          {
            name: 'Jackson Michael',
            cvc: '345',
            expiry: '12/22',
            number: '4255 1000 2046 8006',
            focused: '',
            background: cardThemes[5].background,
            isEdit: false,
          },
          {
            name: 'Christopher Johnson',
            cvc: '222',
            expiry: '09/24',
            number: '5205 0024 2535 5235',
            focused: '',
            background: cardThemes[4].background,
            isEdit: false,
          },
        ]),
      1500,
    ),
  );
