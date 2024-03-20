import { loginCancelUrl, loginInitUrl, loginStatusUrl, logoutUrl } from '../constants'
import { request } from '../utils'
import { Methods } from '../types'

import type { InteractionRequestDataHolder, LoginStatusResponse, LoginUrlProps } from '../types'

type LoginInitRequest = {
  pin: string
} & LoginUrlProps

type LoginStatusRequest = {
  interactionRequestDataHolder: InteractionRequestDataHolder
} & LoginUrlProps

type LoginCancelRequest = {
  interactionRequestDataHolder: InteractionRequestDataHolder
} & LoginUrlProps

export const loginInit = async ({
  pin,
  operatingCompanyCode,
  systemName,
  cKeyMarking,
}: LoginInitRequest): Promise<InteractionRequestDataHolder> =>
  await request<string, InteractionRequestDataHolder>({
    method: Methods.post,
    url: loginInitUrl({ operatingCompanyCode, systemName, cKeyMarking }),
    data: pin,
  })

export const loginStatus = async ({
  interactionRequestDataHolder,
  operatingCompanyCode,
  systemName,
  cKeyMarking,
}: LoginStatusRequest): Promise<LoginStatusResponse> =>
  await request<InteractionRequestDataHolder, LoginStatusResponse>({
    method: Methods.post,
    url: loginStatusUrl({ operatingCompanyCode, systemName, cKeyMarking }),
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
