import { httpApi } from '@app/api/http.api';

export const getUsage = (): Promise<Record<string, any>> => {
  const response = httpApi.get<Record<string, any>>(`/v1/analytics/usage`).then(({ data }) => {
    console.log(response, 'response');
    return data;
  });
  // console.log
  return response;
};
