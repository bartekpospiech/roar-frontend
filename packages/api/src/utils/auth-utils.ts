import { AxiosError } from 'axios'
import { cookieService } from '@roar/utils'
import { fetchSystemInfo } from '../repository'

const basePath = window.RUNTIME_CONFIG?.BASE_APP_CONTEXT_PATH

export const shouldRetry =
  (maxRetries = 0) =>
  (failureCount: number, error: unknown) =>
    failureCount < maxRetries || (error instanceof AxiosError && error.status === 401)

export const exitAuthenticated = () => {
  sessionStorage.clear()
  cookieService.remove('AUTHENTICATED')
  window.location.pathname = `/${basePath}/`
}

export const fetchSystemInfoLoader = async () => {
  const data = await fetchSystemInfo()

  if (data) {
    sessionStorage.setItem('aaCompanyCode', data.aaCompanyCode.toString())
    sessionStorage.setItem('mksName', data.mksName.toString())
    sessionStorage.setItem('cKeyMarking', data.cKeyMarking.toString())
    sessionStorage.setItem('mksType', data.mksType.toString())
  }
}
