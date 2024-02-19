import { httpApi } from '@app/api/http.api';

export type GitAppUsageType = {
  repo_name: string;
  organization_name: string;
  installation_id: number;
  id?: number;
};

export const getAssistantUsage = (): Promise<Record<string, number>> =>
  httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => data);

export const getGitAppUsage = (): Promise<GitAppUsageType[]> =>
  httpApi.get<GitAppUsageType[]>('/app/github/list').then(({ data }) => data);

export const getGitAppUsageForRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, number> | null> => {
  const url = `/v1/analytics/usage/githubApp?orgName=${orgName}&repoName=${repoName}&id=${id}`;
  return httpApi.get<Record<string, number> | null>(url).then(({ data }) => data);
};

export const triggerDocStringForEntireRepository = (id: number): Promise<Record<string, number> | null> => {
  const url = `/v1/analytics/usage/githubApp?installationId=${id}`;
  return httpApi.get<Record<string, number> | null>(url).then(({ data }) => data);
};

export const exchangeRateApi = (): Promise<number> => {
  const url = `/v1/analytics/conversionRates`;
  return httpApi.get<number>(url).then(({ data }) => data);
};
