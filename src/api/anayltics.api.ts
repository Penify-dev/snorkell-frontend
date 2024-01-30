import { httpApi } from '@app/api/http.api';

type UsageCountType = {
  [key: string]: number;
};

export type GitAppUsageType = {
  repo_name: string;
  usage_count: UsageCountType;
};

export const getAssistantUsage = (): Promise<Record<string, number>> =>
  httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => data);

export const getGitAppUsage = (): Promise<GitAppUsageType[]> =>
  httpApi.get<GitAppUsageType[]>('/v1/analytics/usage/github-app-usage').then(({ data }) => data);
