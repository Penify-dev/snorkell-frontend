import { httpApi } from '@app/api/http.api';
// import './mocks/auth.api.mock';
import { UserModel } from '@app/domain/UserModel';
// import axios from 'axios';
// import { AxiosRequestConfig } from 'axios';
import * as qs from 'qs';
import { BasicTableRow } from './table.api';

export interface AuthData {
  email: string;
  password: string;
}

export interface SignUpRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const transformSignUpRequestForBackend = (signUpData: SignUpRequest) => {
  return {
    ...signUpData,
    first_name: signUpData.firstName,
    last_name: signUpData.lastName,
    username: signUpData.email,
  };
};

export interface ResetPasswordRequest {
  email: string;
}

export interface SecurityCodePayload {
  code: string;
  email: string;
}

export interface NewPasswordData {
  newPassword: string;
  email: string;
  code: string;
}

export interface NewPasswordDataWithOldPassword {
  newPassword: string;
  password: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: UserModel;
  tokenType: string;
}

export interface SignUpResponse {
  token: string;
  token_type: string;
  user: UserModel;
}

export const login = (loginPayload: LoginRequest): Promise<LoginResponse> => {
  console.log(loginPayload, 'loginPayload');
  return httpApi
    .post<LoginResponse>('/login', qs.stringify({ ...loginPayload, username: loginPayload.email }))
    .then(({ data }) => data);
};

/**
 * Transforms the sign-up request data to match the backend's expected format.
 * 
 * @param {SignUpRequest} signUpData - The original sign-up request data.
 * 
 * @returns {Object} The transformed sign-up request data with the following changes:
 * - `firstName` is mapped to `first_name`
 * - `lastName` is mapped to `last_name`
 * - `email` is mapped to `username`
 * - All other properties remain unchanged.
 * 
 * @example
 * const originalData = {
 *   firstName: 'John',
 *   lastName: 'Doe',
 *   email: 'john.doe@example.com',
 *   password: 'securePassword123'
 * };
 * 
 * const transformedData = transformSignUpRequestForBackend(originalData);
 * console.log(transformedData);
 * // Outputs:
 * // {
 * //   firstName: 'John',
 * //   lastName: 'Doe',
 * //   email: 'john.doe@example.com',
 * //   password: 'securePassword123',
 * //   first_name: 'John',
 * //   last_name: 'Doe',
 * //   username: 'john.doe@example.com'
 * // }
 */
export const loginGoogle = (loginPayload: LoginRequest): Promise<LoginResponse> => {
  console.log(loginPayload, 'loginPayload');
  return httpApi.get<LoginResponse>('/google/login').then(({ data }) => {
    console.log(data, 'data');
    return data;
  });
};

export const loginGithub = (urlParam: URLSearchParams): Promise<LoginResponse> => {
  const url = `/github/callback?${urlParam}`;
  return httpApi.get<LoginResponse>(url).then(({ data }) => {
    return data;
  });
};

export const refreshToken = (): Promise<LoginResponse> => {
  const url = '/refreshToken';
  return httpApi.get<LoginResponse>(url).then(({ data }) => {
    return data;
  });
};

export const signUp = async (signUpData: SignUpRequest): Promise<SignUpResponse> => {
  const transformSignUpRequest = transformSignUpRequestForBackend(signUpData);
  return await httpApi.post<SignUpResponse>('/signup', { ...transformSignUpRequest }).then(({ data }) => data);
};

export const resetPassword = (resetPasswordPayload: ResetPasswordRequest): Promise<undefined> =>
  httpApi.post<undefined>('forgotPassword', { ...resetPasswordPayload }).then(({ data }) => data);

export const verifySecurityCode = (securityCodePayload: SecurityCodePayload): Promise<undefined> =>
  httpApi.post<undefined>('verifySecurityCode', { ...securityCodePayload }).then(({ data }) => data);

export const setNewPassword = (newPasswordData: NewPasswordData): Promise<undefined> =>
  httpApi.post<undefined>('setNewPassword', { ...newPasswordData }).then(({ data }) => data);

export const setNewPasswordFromOldPassword = (newPasswordData: NewPasswordDataWithOldPassword): Promise<undefined> =>
  httpApi.post<undefined>('setNewPasswordFromOldPassword', { ...newPasswordData }).then(({ data }) => data);

export const getAllApiToken = (): Promise<BasicTableRow[]> =>
  httpApi.get<BasicTableRow[]>('/v1/apiToken/get/all').then(({ data }) => data);

export const createApiToken = (): Promise<BasicTableRow> =>
  httpApi.get<BasicTableRow>('/v1/apiToken/create').then(({ data }) => data);

export const deleteApiToken = (id: number): Promise<Record<string, string>> =>
  httpApi.get<Record<string, string>>(`/v1/apiToken/${id}/delete`).then(({ data }) => data);

export const toggleApiToken = (id: number): Promise<Record<string, string>> =>
  httpApi.get<Record<string, string>>(`/v1/apiToken/${id}/toggle`).then(({ data }) => data);
