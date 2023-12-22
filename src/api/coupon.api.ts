import { readToken } from '@app/services/localStorage.service';

export interface CouponProps {
  id: number;
  user_id: number;
  coupon_code: string;
  is_used: boolean;
  used_at: string | null;
  amount: number;
  currency: string;
  coupon_type: string;
  coupon_state: string;
}

export interface Pagination {
  current?: number;
  pageSize?: number;
  total?: number;
}

export interface CouponResponse {
  data: CouponProps[];
  pagination: Pagination;
}

const couponHeaders = new Headers();
couponHeaders.append('Authorization', `Bearer ${readToken()}`);

export const fetchAllCoupon = async (pagination: Pagination): Promise<CouponResponse> => {
  const coupon_API_URL = `${process.env.REACT_APP_BASE_URL}/v1/coupon/get/all`;

  try {
    const response = await fetch(coupon_API_URL, {
      method: 'GET',
      headers: couponHeaders,
      redirect: 'follow',
    });

    const data = await response.json();

    return {
      data,
      pagination: { ...pagination, total: data.length },
    };
  } catch (err) {
    console.error('Error fetching coupons: ', err);
    throw err;
  }
};

couponHeaders.append('Content-Type', 'application/json');

export const redeemCoupon = () => {
  const redeem_API_URL = `${process.env.REACT_APP_BASE_URL}/v1/coupon/redeem`;

  return fetch(redeem_API_URL, {
    method: 'POST',
    headers: couponHeaders,
    body: JSON.stringify({
      redeem_type: 'hello',
      redeem_id: 'world',
    }),
    redirect: 'follow',
  });
};
