import { httpApi } from '@app/api/http.api';

export type GitAppUsageType = {
  repo_name: string;
  organization_name: string;
  installation_id: number;
  id?: number;
  vendor: string;
  plan_type?: string;
};

export const getAssistantUsage = (): Promise<Record<string, number>> =>
  httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => data);

export const getGitAppUsage = (orgName?: string): Promise<GitAppUsageType[]> => {
  const url = orgName ? `/app/github/list?orgName=${orgName}` : '/app/github/list';
  return httpApi.get<GitAppUsageType[]>(url).then(({ data }) => data);
};

export const getGitAppUsageForRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, number> | null> => {
  const url = `/v1/analytics/usage/githubApp?orgName=${orgName}&repoName=${repoName}&id=${id}`;
  return httpApi.get<Record<string, number> | null>(url).then(({ data }) => data);
};

export const triggerDocStringForEntireRepository = (
  org_name: string,
  installation_id: number,
  repo_name: string,
  github_login_id: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const url = `/app/github/start/repo/documentation?org_name=${org_name}&installation_id=${installation_id}&repo_name=${repo_name}&user_github_login_id=${github_login_id}`;
  return httpApi.get<{ message: string; in_progress: boolean }>(url).then(({ data }) => data);
};

export const getDocStringForEntireRepositoryStatus = (
  org_name: string,
  installation_id: number,
  repo_name: string,
): Promise<string> => {
  const url = `/app/github/status/repo/documentation?org_name=${org_name}&installation_id=${installation_id}&repo_name=${repo_name}`;
  return httpApi.get<string>(url).then(({ data }) => data);
};

export const exchangeRateApi = (): Promise<number> => {
  const url = `/v1/analytics/conversionRates`;
  return httpApi.get<number>(url).then(({ data }) => data);
};
