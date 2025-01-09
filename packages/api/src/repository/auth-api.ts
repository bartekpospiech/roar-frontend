import { loginCancelUrl, loginInitUrl, loginStatusUrl, logoutUrl, systemInfoUrl } from '../constants'
import { request } from '../utils'
import { Methods } from '../types'

import type { InteractionRequestId, LoginStatusResponse, LoginUrlProps } from '../types'

type LoginInitRequest = {
  pin: string
}

type LoginStatusRequest = {
  InteractionRequestId: InteractionRequestId
} & LoginUrlProps

type LoginCancelRequest = {
  InteractionRequestId: InteractionRequestId
} & LoginUrlProps

export const fetchSystemInfo = async (): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.get,
    url: systemInfoUrl,
    withCredentials: true,
  })

export const loginInit = async ({ pin }: LoginInitRequest): Promise<InteractionRequestId> =>
  await request<unknown, InteractionRequestId>({
    method: Methods.post,
    url: loginInitUrl,
    data: { pin },
  })

export const loginStatus = async ({ InteractionRequestId }: LoginStatusRequest): Promise<LoginStatusResponse> =>
  await request<InteractionRequestId, LoginStatusResponse>({
    method: Methods.post,
    url: loginStatusUrl,
    data: InteractionRequestId,
  })

export const loginCancel = async ({
  InteractionRequestId,
  operatingCompanyCode,
  systemName,
  cKeyMarking,
}: LoginCancelRequest): Promise<unknown> =>
  await request<InteractionRequestId, unknown>({
    method: Methods.post,
    url: loginCancelUrl({ operatingCompanyCode, systemName, cKeyMarking }),
    data: InteractionRequestId,
  })

export const logout = async ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: logoutUrl({ operatingCompanyCode, systemName, cKeyMarking }),
  })
