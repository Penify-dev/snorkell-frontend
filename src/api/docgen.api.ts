import { AnalysisReport, FunctionDetail } from './git.api';
import httpApi from './http.api';

export type DocGenStatusReponse = {
  messages: string[];
  percentage: number;
  output: Record<string, unknown> | AnalysisReport;
};

export type DocGenInitialResponse = {
  message: string;
  inProgress: boolean;
  lroJobId: string;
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

export const triggerDocGen = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
  genType: string,
): Promise<DocGenInitialResponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc`;
  return httpApi.post<DocGenInitialResponse>(url, { ...data }).then(({ data }) => data);
};

export const getDocGenStatus = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
  genType: string,
  lroJobId: string,
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc/status?jobId=${lroJobId}`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
};

export const triggerAnalysisRepo = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
  analysisType?: string,
): Promise<DocGenInitialResponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  return httpApi.post<DocGenInitialResponse>(url, { ...data }).then(({ data }) => data);
};

export const getAnalysisRepoStatus = (
  orgName: string, 
  repoAccessKey: number, 
  repoName: string, 
  analysisType?: string
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  url = `${url}/status`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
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
