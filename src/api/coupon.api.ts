import httpApi from './http.api';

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

const getAllCoupon = (): Promise<CouponProps[]> =>
  httpApi.get<CouponProps[]>('/v1/coupon/get/all').then(({ data }) => data);

export const redeemAllCoupon = async (id: string, couponType: string) => {
  const config = JSON.stringify({
    redeem_type: couponType,
    redeem_id: id,
  });

  return httpApi
    .post('/v1/coupon/redeem', config, {
      headers: { 'Content-Type': 'application/json' },
    })
    .then(({ data }) => data);
};

export const getAllCouponData = (pagination: Pagination): Promise<CouponResponse> => {
  return new Promise(async (resolve) => {
    try {
      const data = await getAllCoupon();
      resolve({
        data,
        pagination: { ...pagination, total: data.length },
      });
    } catch (err) {
      console.error('Error fetching coupons: ', err);
      throw err;
    }
  });
};
