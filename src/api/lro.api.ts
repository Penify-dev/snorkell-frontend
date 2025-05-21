import httpApi from './http.api';

export enum LroJobState {
  START = "START",
  VALIDATING = "VALIDATING",
  QUEUED = "QUEUED",
  RUNNING = "RUNNING",
  COMPLETE = "COMPLETE",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED",
  TIMEOUT = "TIMEOUT",
}

export enum GitVendor {
  GITHUB = "GITHUB",
  GITLAB = "GITLAB",
  BITBUCKET = "BITBUCKET"
}

export interface LroJob {
  id: number | null;
  userId: number;
  organizationName: string;
  repoName: string;
  track?: string;
  extraKey?: string;
  vendor: GitVendor;
  state: LroJobState;
  jobType: string;
  message?: string;
  /**
   * Python time format string
   * e.g. "2023-04-01T12:34:56Z"
   */
  timeCreated: string;
  /**
   * Python time format string
   * e.g. "2023-04-01T12:34:56Z"
   */
  timeUpdated: string;
  totalTime?: number;
}

/**
 * Fetches LRO jobs with optional organization and repository filters.
 */
export const getLroJobs = (orgName?: string, repoName?: string): Promise<LroJob[]> => {
  let baseUrl = '/v1/lro/list';
  if (orgName) {
    baseUrl += `?orgName=${orgName}`;
  }
  if (orgName && repoName) {
    baseUrl += `&repoName=${repoName}`;
  }
  return httpApi.get<LroJob[]>(`${baseUrl}`).then(({ data }) => data);
};

export const getMultipleLroJobStatus = (jobIds: number[]): Promise<LroJob[]> => {
  return httpApi.get<LroJob[]>(`/v1/lro/status?ids=${jobIds.join(',')}`).then(({ data }) => data);
};

export const getLroJobStatus = (jobId: number): Promise<LroJob> => {
  return httpApi.get<LroJob>(`/v1/lro/${jobId}/status`).then(({ data }) => data);
};

export const getLroJobLogs = (jobId: number): Promise<{logs: string}> => {
  return httpApi.get<{logs: string}>(`/v1/lro/logs/${jobId}`).then(({ data }) => data);
};
