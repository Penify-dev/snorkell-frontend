import { PaymentStatus } from '@app/constants/paymentStatuses';
import { readToken } from '@app/services/localStorage.service';

export interface Payment {
  date: number;
  amount: number;
  planType: string;
  status: PaymentStatus;
}

export const getPaymentHistory = () => {
  const transaction_API_URL = `${process.env.REACT_APP_BASE_URL}/transactions?token=${readToken()}`;

  return fetch(transaction_API_URL);
  /*
    return new Promise<Payment[]>((resolve) => {
    setTimeout(() => {
      resolve([
        {
          date: Date.now(), // Current timestamp
          amount: 100, // Example amount
          planType: 'Basic', // Example plan type
          status: {
            id: 1,
            name: 'Paid',
            priority: 1, // Example priority
          },
        },

        {
          date: Date.now(), // Current timestamp
          amount: 100, // Example amount
          planType: 'Pro', // Example plan type
          status: {
            id: 1,
            name: 'Failed',
            priority: 3, // Example priority
          },
        },
      ]);
    }, 1000);
  });
  
  */
};
