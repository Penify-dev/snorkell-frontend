import { load } from '@cashfreepayments/cashfree-js';
import httpApi from './http.api';

interface CashfreeStandardResponse {
  session_id: string;
}

interface CashfreeSubscriptionResponse {
  message: string;
  redirect_link: string;
}

const CASHFREE_MODE = "production"; // "sandbox"
const STANDARD_CHECKOUT_URL = '/cashfree/checkout';
const SUBSCRIPTION_CHECKOUT_URL = '/cashfree/subscription';

async function loadCashfreeInstance() {
  return await load({ mode: CASHFREE_MODE });
}

export async function cashfreeStandardCheckout(productId: string, repoId: string) {
  try {
    const cashfree = await loadCashfreeInstance();
    const { data } = await httpApi.get<CashfreeStandardResponse>(
      `${STANDARD_CHECKOUT_URL}?product_id=${productId}&repo_ids=${repoId}`
    );
    cashfree.checkout({
      paymentSessionId: data.session_id,
      redirectTarget: '_self',
    });
  } catch (error) {
    console.error('Error initiating standard checkout:', error);
  }
}

export async function cashfreeSubscriptionCheckout(productId: string, repoId: string) {
  try {
    const { data } = await httpApi.get<CashfreeSubscriptionResponse>(
      `${SUBSCRIPTION_CHECKOUT_URL}?product_id=${productId}&repo_ids=${repoId}`
    );
    // redirect to new tab
    window.open(data.redirect_link, '_blank');
  } catch (error) {
    console.error('Error initiating subscription checkout:', error);
  }
}
