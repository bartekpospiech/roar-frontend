import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import { AxiosRequestHeaders, Methods } from '../types'
import { refreshToken } from '../repository'

const getApiBaseUrl = window.RUNTIME_CONFIG?.BASE_API_URL || 'https://cwm-frontend3-gateway.cliqcwm.aa.st:8082/'

const axiosInstance = axios.create({
  baseURL: getApiBaseUrl,
  headers: {
    'Content-Type': 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
    Accept: 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
  },
})

axiosInstance.interceptors.response.use(
  axiosResponse => {
    return axiosResponse
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      refreshToken()
    }
    if (error.response?.status === 403) {
      refreshToken()
    }
    return Promise.reject(error)
  }
)

axiosInstance.interceptors.request.use(
  axiosRequest => {
    return axiosRequest
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      refreshToken()
    }
    if (error.response?.status === 403) {
      refreshToken()
    }
    return Promise.reject(error)
  }
)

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

  if (params) {
    requestConfig.params = params
  }

  if (data) {
    requestConfig.data = data
  }

  if (headers) {
    requestConfig.headers = headers
  }

  if (withCredentials) {
    requestConfig.withCredentials = true
  }

  if (responseType) {
    requestConfig.responseType = responseType
  }

  const response = await axiosInstance(requestConfig)
  sessionStorage.setItem(
    'xsrf-token',
    response.headers['x-xsrf-token'] ? response.headers['x-xsrf-token'] : sessionStorage.getItem('xsrf-token')
  )

  return { ...response.data, headers: response.headers }
}
