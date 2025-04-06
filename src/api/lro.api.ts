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
  timeCreated?: string;
  timeUpdated?: string;
  totalTime?: number;
}

export const getLroJobs = (orgName: string, repoName: string): Promise<LroJob[]> => {
  return httpApi.get<LroJob[]>(`/v1/lro/list?orgName=${orgName}&repoName=${repoName}`).then(({ data }) => data);
};

export const reopenLroJob = (jobId: number): Promise<{ message: string }> => {
  return httpApi.post<{ message: string }>(`/v1/lro/api/${jobId}/reopen`).then(({ data }) => data);
};

export const getLroJobStatus = (jobId: number): Promise<LroJob> => {
  return httpApi.get<LroJob>(`/v1/lro/api/${jobId}/status`).then(({ data }) => data);
};
