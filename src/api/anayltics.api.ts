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

export const triggerDocStringForEntireRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, string>> => {
  const url = `/app/github/start/repo/documentation?org_name=${orgName}&repo_name=${repoName}&installation_id=${id}`;
  return httpApi.get<Record<string, string>>(url).then(({ data }) => data);
};

export const statusDocStringForEntireRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, string>> => {
  const url = `/app/github/status/repo/documentation?org_name=${orgName}&repo_name=${repoName}&installation_id=${id}`;
  return httpApi.get<Record<string, string>>(url).then(({ data }) => data);
};

