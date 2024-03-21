/* eslint-disable @typescript-eslint/no-unused-vars */
import axios, { AxiosError } from 'axios';
import { ApiError } from '@app/api/ApiError';
import { deleteToken, deleteUser, readToken } from '@app/services/localStorage.service';

const httpApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

// Request interceptor to add Authorization header
httpApi.interceptors.request.use((config) => {
  const token = readToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle specific error codes
httpApi.interceptors.response.use(undefined, (error: AxiosError) => {
  if (error.response?.status === 511) {
    deleteToken();
    deleteUser();
    window.location.href = '/';
  }

  throw error.response?.data?.detail || error.message;
});

export interface ApiErrorData {
  message: string;
}

export default httpApi;
