import { loginInitUrl, loginStatusUrl, logoutUrl, refreshTokenUrl } from '../constants'
import { request } from '../utils'
import { Methods } from '../types'

import type { InteractionRequestId, LoginStatusResponse } from '../types'
import { CanceledError } from 'axios'

type LoginInitRequest = {
  pin: string
}

const basePath = window.RUNTIME_CONFIG?.BASE_APP_CONTEXT_PATH

export const loginInit = async ({ pin }: LoginInitRequest): Promise<InteractionRequestId> =>
  await request<LoginInitRequest, InteractionRequestId>({
    method: Methods.post,
    url: loginInitUrl(),
    data: { pin },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const loginStatus = async ({ interactionRequestId }: InteractionRequestId): Promise<LoginStatusResponse> =>
  await request<InteractionRequestId, LoginStatusResponse>({
    method: Methods.post,
    url: loginStatusUrl(),
    data: { interactionRequestId },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  }).catch(error => {
    sessionStorage.clear()
    return Promise.reject(new Error(error))
  })

export const loginCancel = async ({ interactionRequestId }: InteractionRequestId): Promise<unknown> =>
  await request<InteractionRequestId, unknown>({
    method: Methods.post,
    url: loginStatusUrl(),
    data: { interactionRequestId },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const refreshToken = async () => {
  await request<unknown, unknown>({
    method: Methods.post,
    url: refreshTokenUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  }).catch(error => {
    if (!(error instanceof CanceledError)) {
      sessionStorage.clear()
      window.location.pathname = `/${basePath}/`
    }
    return Promise.reject(error)
  })
}

export const logout = async (): Promise<void> => {
  await request<unknown, unknown>({
    method: Methods.post,
    url: logoutUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  }).catch(error => {
    return Promise.reject(error)
  })
}
