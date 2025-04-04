import { AnalysisReport, FunctionDetail } from './git.api';
import httpApi from './http.api';

export type DocGenReponse = {
  message: string;
  percentage: number;
  output: Record<string, unknown> | AnalysisReport;
};

function buildDocGenData(accessKey: string, orgName: string, repoName: string) {
  return {
    repo_access_key: accessKey,
    git_repo: {
      repo_name: repoName,
      organization_name: orgName,
    },
    vendor: 'GITHUB',
  };
}

export const triggerDocStringForEntireRepository = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/repo/doc`;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getDocStringForEntireRepositoryStatus = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<DocGenReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/repo/doc/status`;
  return httpApi.post<DocGenReponse>(url, { ...data }).then(({ data }) => data);
};

export const triggerAPIDoc = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/api/doc`;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getAPIDocStatus = (orgName: string, repoAccessKey: number, repoName: string): Promise<DocGenReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/api/doc/status`;
  return httpApi.post<DocGenReponse>(url, { ...data }).then(({ data }) => data); // Extract the message property
};

export const triggerArchDoc = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/arch/doc`;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getArchDocStatus = (orgName: string, repoAccessKey: number, repoName: string): Promise<DocGenReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/arch/doc/status`;
  return httpApi.post<DocGenReponse>(url, { ...data }).then(({ data }) => data); // Extract the message property
};


export const triggerAnalysisRepo = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
  analysisType?: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getAnanlysisRepoStatus = (
  orgName: string, 
  repoAccessKey: number, 
  repoName: string, 
  analysisType?: string
): Promise<DocGenReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  url = `${url}/status`;
  return httpApi.post<DocGenReponse>(url, { ...data }).then(({ data }) => data);
};

// Function to fetch function details for a repository
export const getAdvancedRepoAnalysisDetails = (
  orgName: string, repoName: string,
  analysisType: string,
): Promise<FunctionDetail[] | Record<string, string>> => {
  console.log("orgName", orgName);
  console.log("repoName", repoName);
  const data = buildDocGenData("", orgName, repoName);
  const url = `/v1/git/analyze/repo/${analysisType}/details`;
  
  return httpApi.post<FunctionDetail[] | Record<string, string>>(url, { ...data }).then(({ data }) => data); // Extract the message 
};
