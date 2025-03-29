import httpApi from './http.api';

export type SiteUrls = {
  site_url: string;
  analysis_report: Record<string, unknown>;
};

export enum PlanType {
  FREE = "FREE",
  PREMIUM = "PREMIUM",
  PRO = "PRO",
}

export type GitAppUsageType = {
  repo_name: string;
  organization_name: string;
  installation_id: number;
  id: number;
  vendor: string;
  plan_type: PlanType;
  netlify: SiteUrls;
  is_active: boolean;
  is_private: boolean;
  is_installed: boolean;
  user_id: number;
  full_repo_count: number;
  
};

export const getGitAppUsageForRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, number> | null> => {
  const url = `/v1/analytics/usage/githubApp?orgName=${orgName}&repoName=${repoName}&id=${id}`;
  return httpApi.get<Record<string, number> | null>(url).then(({ data }) => data);
};

export const getAssistantUsage = (): Promise<Record<string, number>> =>
  httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => data);

export const getGitAppUsage = (orgName?: string): Promise<GitAppUsageType[]> => {
  const url = orgName ? `/app/github/list?orgName=${orgName}` : '/app/github/list';
  return httpApi.get<GitAppUsageType[]>(url).then(({ data }) => data);
};

export const exchangeRateApi = (): Promise<number> => {
  const url = `/v1/analytics/conversionRates`;
  return httpApi.get<number>(url).then(({ data }) => data);
};

export const getLocationApi = (): Promise<any> => {
  const url = `/v1/analytics/getLocation`;
  return httpApi.get(url).then(({ data }) => data);
};

export const getGitApp = (orgName?: string, repoName?: string, vendor?: string): Promise<GitAppUsageType> => {
  const url = `/app/github/get/repo?orgName=${orgName}&repoName=${repoName}&vendor=${vendor}`;
  return httpApi.get<GitAppUsageType>(url).then(({ data }) => data);
};
