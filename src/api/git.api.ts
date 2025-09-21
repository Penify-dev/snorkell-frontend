import httpApi from './http.api';


export type FunctionCategory = {
  total: number;
  documented: number;
}

export type ComplexityCategorized = {
  high: FunctionCategory;
  medium: FunctionCategory;
  low: FunctionCategory;
}

export type VisibilityCategorized = {
  private: FunctionCategory;
  public: FunctionCategory;
  protected: FunctionCategory;
}

export type BasicFunctionDocAnalysis = {
  complexity: ComplexityCategorized;
  visibility: VisibilityCategorized;
  totalDocumented: number;
  totalFunctions: number;
}

export type AdvancedFunctionDocAnalysis = {
  outdatedDocCount: number;
  urgentDocCount: number;
}

// New types for function details
export enum ScopeCategory {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
  PROTECTED = "PROTECTED"
}

export enum ComplexityCategory {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW"
}

export enum FunctionOutdatedStatusEnum {
  OUTDATED = "OUTDATED",
  CURRENT = "CURRENT"
}


export type FunctionDetail = {
  name: string;
  docstring?: string;
  content: string;
  filePath: string;
  scope: ScopeCategory;
  cyclomaticComplexity?: number;
  
  cognitiveComplexity?: number;
  maintainabilityIndex?: number;
  halsteadVolume?: number;
  halsteadDifficulty?: number;
  halsteadEffort?: number;
  grammarError: boolean;
  funStartLine: number;
  funEndLine: number;
  suggestedDocstring?: string;
  
  complexityCategory?: ComplexityCategory;
  plName: string;
  outdatedDocstring?: boolean;
  urgentDocumentation?: boolean;
  
  hasDocstring: boolean;
  visibilityCategory: string;
  fileName: string;
  isPrivate: boolean;
  gitLocation: string;
  repoName: string;
  repoUrl: string;
  branch: string;
}

export type TextStatistics = {
  fleschReadingEase?: number;
  fleschKincaidGrade?: number;
  smogIndex?: number;
  gunningFogIndex?: number;
  daleChallReadabilityScore?: number;
  automatedReadabilityIndex?: number;
  avgSentenceLength?: number;
  polySyllabCount?: number;
  avgSyllablesPerWord?: number;
  textStandard?: number;
  readingTime?: number; // in seconds
  lines?: number;
  wordCount?: number;
  readmeScore?: number;
}

export type LLMReadmeAnalysisResponse = {
  overallEvaluation: string[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  score: number; // LLM interpretation score
}
  
export type ReadmeAnalysis = {
  lines: number;
  wordCount: number;
  textStatistics: TextStatistics;
  language: string;
  url: string;
  brokenLinks: string[];
  grammarError: number;
  llmInterpretation: LLMReadmeAnalysisResponse;
  calculatedQualityScore: number;
}

export type AnalysisReport = {
  basicFuncDocAnalysis: BasicFunctionDocAnalysis;
  programmingLanguages: Record<string, number>;
  advancedFuncDocAnalysis: AdvancedFunctionDocAnalysis;
  readmeAnalysis: ReadmeAnalysis;
}

export type GitAppMetaData = {
  siteUrl: string;
  analysisReport: AnalysisReport;
};

export type GitAppAdvancedMetaData = {
  analysisReport: AnalysisReport;
};


export enum PlanType {
  FREE = "FREE",
  PREMIUM = "PREMIUM",
  PRO = "PRO",
}

export type GitAppUsageType = {
  repoName: string;
  organizationName: string;
  installationId: number;
  id: number;
  vendor: string;
  planType: PlanType;
  gitAppMetaData: GitAppMetaData;
  gitAppAdvancedMeta: GitAppAdvancedMetaData;
  isActive: boolean;
  isPrivate: boolean;
  isInstalled: boolean;
  userId: number;
};

export type InstallationStatus = {
  status: string;
  message: string;
} | null;

export const getGitAppUsageForRepository = (
  id: number,
  orgName: string,
  repoName: string,
): Promise<Record<string, number> | null> => {
  const url = `/v1/analytics/usage/githubApp?orgName=${orgName}&repoName=${repoName}&id=${id}`;
  return httpApi.get<Record<string, number> | null>(url).then(({ data }) => data);
};

export const getAssistantUsage = (): Promise<Record<string, number>> =>
  httpApi.get<Record<string, number>>(`/v1/analytics/usage`).then(({ data }) => data);

export const getGitAppUsage = (orgName?: string): Promise<GitAppUsageType[]> => {
  const url = orgName ? `/app/github/list?orgName=${orgName}` : '/app/github/list';
  return httpApi.get<GitAppUsageType[]>(url).then(({ data }) => data);
};

export const getGitApp = (orgName?: string, repoName?: string, vendor?: string): Promise<GitAppUsageType> => {
  const url = `/app/github/get/repo?orgName=${orgName}&repoName=${repoName}&vendor=${vendor}`;
  return httpApi.get<GitAppUsageType>(url).then(({ data }) => data);
};

export const getInstallationStatus = (vendor: 'gitlab' | 'bitbucket' | 'azuredevops'): Promise<InstallationStatus> => {
  const url = `/git/${vendor}/install/status`;
  return httpApi.get<InstallationStatus>(url).then(({ data }) => data);
};
