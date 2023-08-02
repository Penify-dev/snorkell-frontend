import { httpApi } from '@app/api/http.api';

export const getUsage = (): Promise<Record<string, number>> => {
  const response = httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => {
    return data;
  });
  // console.log
  return response;
};
