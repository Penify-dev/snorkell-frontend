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

/**
 * Retrieves the status of multiple long-running operations (LRO) jobs by their IDs.
 *
 * @param {number[]} jobIds - An array of job IDs for which to retrieve the status.
 * @returns {Promise<LroJob[]>} A promise that resolves with an array of LroJob objects representing the current status of each job.
 *
 * @throws {Error} If an error occurs during the HTTP request or if the response data is invalid.
 *
 * @example
 * const jobIds = [123, 456];
 * getMultipleLroJobStatus(jobIds)
 *   .then(jobs => console.log(jobs))
 *   .catch(error => console.error('Error retrieving job status:', error));
 */
export const getMultipleLroJobStatus = (jobIds: number[]): Promise<LroJob[]> => {
  return httpApi.get<LroJob[]>(`/v1/lro/status?ids=${jobIds.join(',')}`).then(({ data }) => data);
};

/**
 * Retrieves the status of a long-running operation (LRO) job by its ID.
 *
 * @param {number} jobId - The unique identifier for the LRO job.
 * @returns {Promise<LroJob>} A promise that resolves with the status of the LRO job.
 * @throws {Error} Throws an error if the HTTP request fails.
 * @example
 * getLroJobStatus(12345)
 *   .then(status => console.log(status))
 *   .catch(error => console.error(error));
 */
export const getLroJobStatus = (jobId: number): Promise<LroJob> => {
  return httpApi.get<LroJob>(`/v1/lro/${jobId}/status`).then(({ data }) => data);
};
