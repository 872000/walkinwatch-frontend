import type {
  AuthResponse,
  AuthUser,
  LoginRequestDTO,
  LogoutResponse,
  SuccessResponse,
} from '@walkinwatch/common/types';

import { appConfig } from '../../lib/config';
import { apiRequest } from '../../lib/httpClient';
type ApiSuccess<T> = SuccessResponse<T>;

export const login = (email: string, password: string) =>
  apiRequest<ApiSuccess<AuthResponse>>(appConfig.apiBaseUrl, '/users/login', {
    method: 'POST',
    body: { email, password } satisfies LoginRequestDTO,
  }).then((response) => response.data);

export const fetchCurrentUser = (options?: { signal?: AbortSignal }) =>
  apiRequest<ApiSuccess<AuthUser>>(appConfig.apiBaseUrl, '/users/me', {
    method: 'GET',
    signal: options?.signal,
  }).then((response) => response.data);

export const logout = () =>
  apiRequest<ApiSuccess<LogoutResponse>>(appConfig.apiBaseUrl, '/users/logout', {
    method: 'POST',
  }).then(() => undefined);

export const refreshSession = () =>
  apiRequest<ApiSuccess<AuthResponse>>(appConfig.apiBaseUrl, '/users/refresh', {
    method: 'POST',
  }).then((response) => response.data);
