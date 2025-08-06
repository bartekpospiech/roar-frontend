import { AxiosError } from 'axios'

export const shouldRetry =
  (maxRetries = 0) =>
  (failureCount: number, error: unknown) =>
    failureCount < maxRetries || (error instanceof AxiosError && error.status === 401)
