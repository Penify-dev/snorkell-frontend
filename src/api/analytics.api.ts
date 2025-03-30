import httpApi from './http.api';



export const exchangeRateApi = (): Promise<number> => {
  const url = `/v1/analytics/conversionRates`;
  return httpApi.get<number>(url).then(({ data }) => data);
};

export const getLocationApi = (): Promise<any> => {
  const url = `/v1/analytics/getLocation`;
  return httpApi.get(url).then(({ data }) => data);
};