import { loginCancelUrl, loginInitUrl, loginStatusUrl, logoutUrl, systemInfoUrl } from '../constants'
import { request } from '../utils'
import { Methods } from '../types'

import type { InteractionRequestDataHolder, LoginStatusResponse, LoginUrlProps } from '../types'

type LoginInitRequest = {
  pin: string
}

type LoginStatusRequest = {
  interactionRequestDataHolder: InteractionRequestDataHolder
} & LoginUrlProps

type LoginCancelRequest = {
  interactionRequestDataHolder: InteractionRequestDataHolder
} & LoginUrlProps

export const fetchSystemInfo = async (): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.get,
    url: systemInfoUrl,
    withCredentials: true,
  })

export const loginInit = async ({ pin }: LoginInitRequest): Promise<InteractionRequestDataHolder> =>
  await request<unknown, InteractionRequestDataHolder>({
    method: Methods.post,
    url: loginInitUrl,
    data: { pin },
  })

export const loginStatus = async ({ interactionRequestDataHolder }: LoginStatusRequest): Promise<LoginStatusResponse> =>
  await request<InteractionRequestDataHolder, LoginStatusResponse>({
    method: Methods.post,
    url: loginStatusUrl,
    data: interactionRequestDataHolder,
  })

export const loginCancel = async ({
  interactionRequestDataHolder,
  operatingCompanyCode,
  systemName,
  cKeyMarking,
}: LoginCancelRequest): Promise<unknown> =>
  await request<InteractionRequestDataHolder, unknown>({
    method: Methods.post,
    url: loginCancelUrl({ operatingCompanyCode, systemName, cKeyMarking }),
    data: interactionRequestDataHolder,
  })

export const logout = async ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: logoutUrl({ operatingCompanyCode, systemName, cKeyMarking }),
  })
