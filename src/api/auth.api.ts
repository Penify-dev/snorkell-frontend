import httpApi from './http.api';
import { UserModel } from '@app/domain/UserModel';
import qs from 'qs';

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

const transformSignUpRequestForBackend = (signUpData: SignUpRequest) => {
  return {
    ...signUpData,
    first_name: signUpData.firstName,
    last_name: signUpData.lastName,
    username: signUpData.email,
  };
};

export const login = (loginPayload: LoginRequest): Promise<LoginResponse> =>
  httpApi
    .post<LoginResponse>('/login', qs.stringify({ ...loginPayload, username: loginPayload.email }))
    .then(({ data }) => data);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const loginGoogle = (loginPayload: LoginRequest): Promise<LoginResponse> =>
  httpApi.get<LoginResponse>('/google/login').then(({ data }) => data);

export const loginGithub = (urlParam: URLSearchParams): Promise<LoginResponse> => {
  const url = `/github/callback?${urlParam}`;
  return httpApi.get<LoginResponse>(url).then(({ data }) => data);
};

export const refreshToken = (): Promise<LoginResponse> => {
  const url = '/refreshToken';
  return httpApi.get<LoginResponse>(url).then(({ data }) => data);
};

export const signUp = async (signUpData: SignUpRequest): Promise<SignUpResponse> => {
  const transformSignUpRequest = transformSignUpRequestForBackend(signUpData);
  return await httpApi.post<SignUpResponse>('/signup', { ...transformSignUpRequest }).then(({ data }) => data);
};

export const generateActivationLink = () =>
  httpApi.get<{ success: boolean }>('generateActivationLink').then(({ data }) => data);

export const resetPassword = (resetPasswordPayload: ResetPasswordRequest): Promise<undefined> =>
  httpApi.post<undefined>('forgotPassword', { ...resetPasswordPayload }).then(({ data }) => data);

export const verifySecurityCode = (securityCodePayload: SecurityCodePayload): Promise<undefined> =>
  httpApi.post<undefined>('verifySecurityCode', { ...securityCodePayload }).then(({ data }) => data);

export const setNewPassword = (newPasswordData: NewPasswordData): Promise<undefined> =>
  httpApi.post<undefined>('setNewPassword', { ...newPasswordData }).then(({ data }) => data);

export const setNewPasswordFromOldPassword = (newPasswordData: NewPasswordDataWithOldPassword): Promise<undefined> =>
  httpApi.post<undefined>('setNewPasswordFromOldPassword', { ...newPasswordData }).then(({ data }) => data);
