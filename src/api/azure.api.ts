import httpApi from './http.api';

export interface AzurePATValidationResponse {
  isValid: boolean;
  message?: string;
}

/**
 * Checks if the stored Azure DevOps PAT token is valid
 * 
 * @returns A promise resolving to a validation response with isValid status
 */
export const checkAzurePAT = (orgName: string): Promise<AzurePATValidationResponse> => {
  const url = '/v1/azure/pat?organization=' + orgName;
  return httpApi.get<AzurePATValidationResponse>(url)
    .then(({ data }) => data);
};

/**
 * Stores a new Azure DevOps PAT token
 * 
 * @param {string} pat - The Personal Access Token for Azure DevOps
 * @returns A promise resolving to a validation response with success status
 */
export const storeAzurePAT = (orgName: string, pat: string): Promise<AzurePATValidationResponse> => {
  const url = '/v1/azure/pat?organization=' + orgName;
  // Send PAT as a header for better security
  const config = {
    headers: {
      'X-Azure-PAT': pat
    }
  };
  return httpApi.post<AzurePATValidationResponse>(url, {}, config)
    .then(({ data }) => data);
};
