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

export type FunctionOutdatedResponseSchema = {
  status: FunctionOutdatedStatusEnum;
  explanation: string;
  docstring?: string;
  grammarError?: boolean;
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
  
  complexityCategory?: ComplexityCategory;
  languageType: string;
  outdatedStatus?: FunctionOutdatedResponseSchema;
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

// class TextStatistics(BaseSchema):
//     """Schema for README text statistics."""

//     flesch_reading_ease: Optional[float] = Field(default=None, description="Flesch Reading Ease score")
//     flesch_kincaid_grade: Optional[float] = Field(default=None, description="Flesch-Kincaid Grade Level score")
//     smog_index: Optional[float] = Field(default=None, description="SMOG Index score")
//     gunning_fog_index: Optional[float] = Field(default=None, description="Gunning Fog Index score")
//     dale_chall_readability_score: Optional[float] = Field(default=None, description="Dale-Chall Readability Score")
//     automated_readability_index: Optional[float] = Field(default=None, description="Automated Readability Index score")
//     avg_sentence_length: Optional[float] = Field(default=None, description="Average sentence length in the text")
//     poly_syllab_count: Optional[float] = Field(default=None, description="Count of polysyllabic words in the text")
//     avg_syllables_per_word: Optional[float] = Field(default=None, description="Average syllables per word in the text")
//     text_standard: Optional[float] = Field(default=None, description="Text Standard score")
//     reading_time: Optional[float] = Field(default=None, description="Estimated reading time in minutes")
//     lines: Optional[int] = Field(default=None, description="Number of lines in the text")
//     word_count: Optional[int] = Field(default=None, description="Word count in the text")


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
  readingTime?: number;
  lines?: number;
  wordCount?: number;
  readmeScore?: number;
}
  
export type ReadmeAnalysis = {
  lines: number;
  wordCount: number;
  textStatistics: TextStatistics;
  language: string;
  url: string;
  brokenLinks: number;
  grammarError: number;
  llmInterpretationScore: number;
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

