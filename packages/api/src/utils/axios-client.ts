import axios, { AxiosError, AxiosRequestConfig, AxiosRequestHeaders } from 'axios'
import { Methods } from '../types'

const env = process.env.NODE_ENV === 'development' ? { DEBUG_ENABLED: true } : { DEBUG_ENABLED: false }
const getApiBaseUrl = window.RUNTIME_CONFIG?.BASE_API_URL || process.env.REACT_APP_BASE_API_URL

const axiosInstance = axios.create({
  baseURL: getApiBaseUrl,
  headers: {
    'Content-Type': 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
    Accept: 'application/vnd.assaabloy.cliq-web-manager.administrator-0.1+json',
  },
})

axiosInstance.interceptors.response.use(
  axiosResponse => {
    env.DEBUG_ENABLED && console.log(axiosResponse)
    return axiosResponse
  },
  (error: AxiosError) => {
    env.DEBUG_ENABLED && console.log(error)
    return Promise.reject(error)
  }
)

axiosInstance.interceptors.request.use(
  axiosRequest => {
    env.DEBUG_ENABLED && console.log(axiosRequest)
    return axiosRequest
  },
  (error: AxiosError) => {
    env.DEBUG_ENABLED && console.log(error)
    if (error.response?.status === 401) {
      //TODO: handle unauthorized requests
    }
    if (error.response?.status === 403) {
      //TODO: handle unauthorized requests
    }
    return Promise.reject(error)
  }
)

export const request = async <RequestDataType, ResponseType>({
  url,
  method = Methods.get,
  data,
  withCredentials = false,
  headers,
  responseType = 'json',
}: {
  url: string
  method?: Methods
  data?: RequestDataType
  withCredentials?: boolean
  headers?: AxiosRequestHeaders
  responseType?: 'json' | 'arraybuffer' | 'blob' | 'document' | 'text' | 'stream'
}): Promise<ResponseType> => {
  const requestConfig: AxiosRequestConfig = {
    method: method ?? Methods.get,
    url,
  }

  if (data && method === Methods.get) {
    requestConfig.params = data
  }

  if (data && method !== Methods.get) {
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
  // eslint-disable-next-line no-undef
  sessionStorage.setItem(
    'count',
    JSON.stringify(response.headers['x-total-count'] ? response.headers['x-total-count'] : 0)
  )
  return response.data ?? response
}
