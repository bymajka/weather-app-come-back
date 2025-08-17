import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

export interface ApiErrorResponse {
  message: string;
  cod?: string;
}

export interface ApiTag {
  type: 'Current' | 'Forecast' | 'Hourly';
  id: string;
}

export type ApiError = FetchBaseQueryError & {
  data?: ApiErrorResponse;
};

export function isApiErrorResponse(data: unknown): data is ApiErrorResponse {
  return typeof data === 'object' && data !== null && 'message' in data;
}
