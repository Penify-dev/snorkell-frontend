import httpApi from './http.api';

interface PaypalStandardResponse {
  approval_url: string;
}

export async function paypalStandardCheckout(productId: string, repoId: string) {
  try {
    const { data } = await httpApi.get<PaypalStandardResponse>(
      `/paypal/checkout?product_id=${productId}&repo_ids=${repoId}`
    );

    window.location.href = data.approval_url;
  } catch (error) {
    console.error('Error initiating standard checkout:', error);
  }
}
