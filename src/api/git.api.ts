import exp from 'constants';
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
  PRIVATE = "PROTECTED"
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

export type FunctionOutdatedResponseSchema = {
  status: FunctionOutdatedStatusEnum;
  explanation: string;
  docstring?: string;
  grammar_error?: boolean;
}

export type FunctionDetail = {
  name: string;
  docstring?: string;
  content: string;
  file_path: string;
  scope: ScopeCategory;
  cyclomatic_complexity?: number;
  
  cognitive_complexity?: number;
  maintainability_index?: number;
  halstead_volume?: number;
  halstead_difficulty?: number;
  halstead_effort?: number;
  
  complexity_category?: ComplexityCategory;
  language_type: string;
  outdated_status?: FunctionOutdatedResponseSchema;
  urgent_documentation?: boolean;
  
  has_docstring: boolean;
  visibility_category: string;
  file_name: string;
  is_private: boolean;
}

export type AnalysisReport = {
  basicFuncDocAnalysis: BasicFunctionDocAnalysis;
  programmingLanguages: Record<string, number>;
  advancedFuncDocAnalysis: AdvancedFunctionDocAnalysis;
}

export type GitAppMetaData = {
  siteUrl: string;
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
  isActive: boolean;
  isPrivate: boolean;
  isInstalled: boolean;
  userId: number;
  full_repo_count: number;
};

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

