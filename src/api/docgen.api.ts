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

  

function buildDocGenData( orgName: string, repoName: string) {
  return {
    git_repo: {
      repo_name: repoName,
      organization_name: orgName,
    },
    vendor: 'GITHUB',
  };
}

export const triggerDocGen = (
  orgName: string,
  repoName: string,
  genType: string,
): Promise<DocGenInitialResponse> => {
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc`;
  return httpApi.post<DocGenInitialResponse>(url, { ...data }).then(({ data }) => data);
};

export const getDocGenStatus = (
  orgName: string,
  repoName: string,
  genType: string,
  lroJobId: string,
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc/status?jobId=${lroJobId}`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
};

export const terminateDocGen = (
  orgName: string,
  repoName: string,
  genType: string,
  lroJobId: string,
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc/terminate?jobId=${lroJobId}`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
};

export const triggerAnalysisRepo = (
  orgName: string,
  repoName: string,
  analysisType?: string,
): Promise<DocGenInitialResponse> => {
  const data = buildDocGenData(orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  return httpApi.post<DocGenInitialResponse>(url, { ...data }).then(({ data }) => data);
};

export const getAnalysisRepoStatus = (
  orgName: string, 
  repoName: string, 
  analysisType: string,
  lroJobId: string,
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  url = `${url}/status?jobId=${lroJobId}`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
};

export const terminateAnalysisRepo = (
  orgName: string, 
  repoName: string, 
  analysisType?: string
): Promise<DocGenStatusReponse> => {
  const data = buildDocGenData(orgName, repoName);
  let url = `/v1/git/analyze/repo`;
  // Only append analysisType to URL if it's provided and not empty
  url = analysisType && analysisType.trim() !== '' ? `${url}/${analysisType}` : url;
  url = `${url}/terminate`;
  return httpApi.post<DocGenStatusReponse>(url, { ...data }).then(({ data }) => data);
};

// Function to fetch function details for a repository
export const getAdvancedRepoAnalysisDetails = (
  orgName: string, repoName: string,
  analysisType: string,
): Promise<FunctionDetail[] | Record<string, string>> => {
  console.log("orgName", orgName);
  console.log("repoName", repoName);
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/analyze/repo/${analysisType}/details`;
  
  return httpApi.post<FunctionDetail[] | Record<string, string>>(url, { ...data }).then(({ data }) => data); // Extract the message 
};
