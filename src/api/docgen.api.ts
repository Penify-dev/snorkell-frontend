import { FunctionDetail } from './git.api';
import httpApi from './http.api';

// Types for docstring style configuration
export enum PythonDocstringStyle {
  GOOGLE = "GOOGLE",
  EPYDOC = "EPYDOC",
  NUMPYDOC = "NUMPYDOC",
  REST = "REST"
}

export enum JavaScriptDocstringStyle {
  JSDOC = "JSDoc"
}

export enum JavaDocstringStyle {
  JAVADOC = "JavaDoc"
}

export enum CSharpDocstringStyle {
  XML = "XML"
}

export enum KotlinDocstringStyle {
  KDOC = "KDoc"
}

export enum CDocstringStyle {
  DOXYGEN = "Doxygen",
  JAVADOC_STYLE = "JavaDoc-Style"
}

export interface LanguageStyleGuide {
  docstringStyle: string;
  maxDocStringLength: number;
  fileExtension: string[];
}

export interface DocStyleGuide {
  language: Record<string, LanguageStyleGuide>;
}

export type DocGenStatusReponse = {
  messages: string[];
  percentage: number;
};

export type DocGenInitialResponse = {
  message: string;
  inProgress: boolean;
  lroJobId: string;
};

// Default docstring style configuration map
export const defaultDocstringStyles: Record<string, LanguageStyleGuide> = {
  "python": {
    docstringStyle: PythonDocstringStyle.GOOGLE,
    maxDocStringLength: 79,
    fileExtension: [".py"]
  },
  "javascript": {
    docstringStyle: JavaScriptDocstringStyle.JSDOC,
    maxDocStringLength: 79,
    fileExtension: [".js", ".jsx"]
  },
  "typescript": {
    docstringStyle: JavaScriptDocstringStyle.JSDOC,
    maxDocStringLength: 79,
    fileExtension: [".ts", ".tsx"]
  },
  "java": {
    docstringStyle: JavaDocstringStyle.JAVADOC,
    maxDocStringLength: 100,
    fileExtension: [".java"]
  },
  "csharp": {
    docstringStyle: CSharpDocstringStyle.XML,
    maxDocStringLength: 100,
    fileExtension: [".cs"]
  },
  "kotlin": {
    docstringStyle: KotlinDocstringStyle.KDOC,
    maxDocStringLength: 100,
    fileExtension: [".kt"]
  },
  "c": {
    docstringStyle: CDocstringStyle.DOXYGEN,
    maxDocStringLength: 100,
    fileExtension: [".c", ".h"]
  },
  "cpp": {
    docstringStyle: CDocstringStyle.DOXYGEN,
    maxDocStringLength: 100,
    fileExtension: [".cpp"]
  }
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
  styleGuide?: DocStyleGuide,
): Promise<DocGenInitialResponse> => {
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/generate/${genType}/doc`;
  return httpApi.post<DocGenInitialResponse>(url, { ...data, style_guide: styleGuide }).then(({ data }) => data);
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
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/analyze/repo/${analysisType}/details`;
  
  return httpApi.post<FunctionDetail[] | Record<string, string>>(url, { ...data }).then(({ data }) => data); // Extract the message 
};

export const getLanguage = (
  orgName: string,
  repoName: string,
): Promise<Record<string, number>> => {
  // Function to fetch language details for a repository
  const data = buildDocGenData(orgName, repoName);
  const url = `/v1/git/repo/language`;
  return httpApi.post<Record<string, number>>(url, { ...data }).then(({ data }) => data);
};