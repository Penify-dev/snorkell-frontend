import { load } from '@cashfreepayments/cashfree-js';
import httpApi from './http.api';
import { paymentCheckout, PaymentCheckoutResponse } from '@app/api/paymentSelector.ts';

export interface CashFreeSubscriptionResponse {
  message: string;
  redirect_link: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cashfree: any;

async function initializeCashfree() {
  cashfree = await load({
    mode: 'production', //or sandbox
  });
}

initializeCashfree();

export const cashfreeSubscription = async (
  productId: string,
  repo_ids: string,
): Promise<CashFreeSubscriptionResponse> => {
  const url = `/cashfree/subscription?product_id=${productId}&repo_ids=${repo_ids}`;
  return httpApi.get<CashFreeSubscriptionResponse>(url).then(({ data }) => data);
};

export const cashfreeDoPayment = async (sessionId: string) => {
  const checkoutOptions = {
    paymentSessionId: sessionId,
    redirectTarget: '_self',
  };
  cashfree.checkout(checkoutOptions);
};

export const cashfreeDoSubscription = async (productId: string, repo_ids: string) => {
  // const cashfreeCheckout: CashFreeCheckoutResponse = await cashFreeCheckout(productId, repo_ids);
  // const checkoutOptions = {
  //   paymentSessionId: cashfreeCheckout.cashfree_session_id,
  //   redirectTarget: '_self',
  // };
  // cashfree.checkout(checkoutOptions);
  const response: CashFreeSubscriptionResponse = await cashfreeSubscription(productId, repo_ids);
  return response.redirect_link;
};
