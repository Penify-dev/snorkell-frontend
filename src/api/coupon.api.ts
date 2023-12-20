import { readToken } from '@app/services/localStorage.service';

const couponHeaders = new Headers();
couponHeaders.append('Authorization', `Bearer ${readToken()}`);

export const fetchAllCoupon = () => {
  const coupon_API_URL = `${process.env.REACT_APP_BASE_URL}/v1/coupon/get/all`;

  return fetch(coupon_API_URL, {
    method: 'GET',
    headers: couponHeaders,
    redirect: 'follow',
  });
};
