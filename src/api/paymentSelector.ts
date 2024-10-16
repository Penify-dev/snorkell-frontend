import httpApi from '@app/api/http.api.ts';
import { cashfreeDoPayment } from '@app/api/cashfree.api.ts';

export interface PaymentCheckoutResponse {
  session_id: string;
  approval_url: string;
  payment_method: 'paypal' | 'cashfree';
}

export const paymentCheckout = (
  productId: string,
  repo_ids: string,
  currency: string,
): Promise<PaymentCheckoutResponse> => {
  const url = `/cashfree/checkout?product_id=${productId}&repo_ids=${repo_ids}&currency=${currency}`;
  return httpApi.get<PaymentCheckoutResponse>(url).then(({ data }) => data);
};

export const paymentSelector = async (productId: string, repo_ids: string, currency: string) => {
  const checkout = await paymentCheckout(productId, repo_ids, currency);

  if (checkout.payment_method === 'cashfree') {
    await cashfreeDoPayment(checkout.session_id);
  }

  if (checkout.payment_method === 'paypal' && checkout.approval_url) {
    window.location.href = checkout.approval_url;
  }
};
