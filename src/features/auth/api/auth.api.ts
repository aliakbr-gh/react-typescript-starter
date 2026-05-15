import { apiClient } from '../../../shared/api/httpClient'
import type { LoginCredentials, LoginResponse } from '../types/auth.types'

export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<LoginResponse, LoginCredentials>('/auth/login', credentials),
  me: () => apiClient.get<LoginResponse['user']>('/auth/me'),
}
