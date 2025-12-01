import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import { AxiosRequestHeaders, Methods } from '../types'
import { refreshToken } from '../repository'
import { refreshTokenUrl } from '../constants'
import { NotFoundError } from './auth-utils'

const getApiBaseUrl = window.RUNTIME_CONFIG?.BASE_API_URL

const axiosInstance = axios.create({
  baseURL: getApiBaseUrl,
  headers: {
    'Content-Type': 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
    Accept: 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
  },
})

const isRefreshRequest = (config: AxiosRequestConfig) => config.url === refreshTokenUrl()
let isRefreshing = false

axiosInstance.interceptors.response.use(
  response => {
    if (isRefreshRequest(response.config)) {
      isRefreshing = false
    }

    return response
  },
  (error: AxiosError) => {
    if (error.response?.status === 401 && !isRefreshRequest(error.response.config)) {
      refreshToken()
    } else if (error.response?.status === 404) {
      return Promise.reject(new NotFoundError(error.message))
    }

    return Promise.reject(error)
  }
)

axiosInstance.interceptors.request.use(config => {
  if (isRefreshing) {
    const controller = new AbortController()
    config.signal = controller.signal
    controller.abort()
  }

  if (isRefreshRequest(config)) {
    isRefreshing = true
  }

  return config
})

export const request = async <RequestDataType, ResponseType>({
  url,
  method = Methods.get,
  data,
  params,
  withCredentials = false,
  headers,
  responseType = 'json',
}: {
  url: string
  method?: Methods
  params?: RequestDataType
  data?: RequestDataType
  withCredentials?: boolean
  headers?: AxiosRequestHeaders
  responseType?: 'json' | 'arraybuffer' | 'blob' | 'document' | 'text' | 'stream'
}): Promise<ResponseType> => {
  const requestConfig: AxiosRequestConfig = {
    method: method ?? Methods.get,
    url,
  }
  if (params) requestConfig.params = params
  if (data) requestConfig.data = data
  if (headers) requestConfig.headers = headers
  if (withCredentials) requestConfig.withCredentials = true
  if (responseType) requestConfig.responseType = responseType

  const response = await axiosInstance(requestConfig)
  sessionStorage.setItem(
    'xsrf-token',
    response.headers['x-xsrf-token'] ? response.headers['x-xsrf-token'] : sessionStorage.getItem('xsrf-token')
  )

  return { ...response.data, headers: response.headers }
}
