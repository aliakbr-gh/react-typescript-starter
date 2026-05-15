import { API_BASE_URL } from './api.config'

type RequestOptions<TBody> = Omit<RequestInit, 'body'> & {
  body?: TBody
}

export class ApiError extends Error {
  status: number
  payload: unknown

  constructor(message: string, status: number, payload: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

async function parseResponse(response: Response) {
  const contentType = response.headers.get('content-type')

  if (response.status === 204) {
    return null
  }

  if (contentType?.includes('application/json')) {
    return response.json()
  }

  return response.text()
}

async function request<TResponse, TBody = unknown>(
  endpoint: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  const { body, headers, ...init } = options
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const payload = await parseResponse(response)

  if (!response.ok) {
    throw new ApiError(response.statusText, response.status, payload)
  }

  return payload as TResponse
}

export const apiClient = {
  delete: <TResponse>(endpoint: string, options?: RequestOptions<never>) =>
    request<TResponse>(endpoint, { ...options, method: 'DELETE' }),
  get: <TResponse>(endpoint: string, options?: RequestOptions<never>) =>
    request<TResponse>(endpoint, { ...options, method: 'GET' }),
  patch: <TResponse, TBody>(endpoint: string, body: TBody, options?: RequestOptions<TBody>) =>
    request<TResponse, TBody>(endpoint, { ...options, body, method: 'PATCH' }),
  post: <TResponse, TBody>(endpoint: string, body: TBody, options?: RequestOptions<TBody>) =>
    request<TResponse, TBody>(endpoint, { ...options, body, method: 'POST' }),
  put: <TResponse, TBody>(endpoint: string, body: TBody, options?: RequestOptions<TBody>) =>
    request<TResponse, TBody>(endpoint, { ...options, body, method: 'PUT' }),
}
