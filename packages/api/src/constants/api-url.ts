import type { LoginUrlProps } from '../types'

export const systemInfoUrl = '/system-info'
export const loginInitUrl = '/login-init'
export const loginStatusUrl = '/login-status'
export const keyListUrl = '/key'
export const propertyListUrl = '/property'
export const cylinderListUrl = '/cylinder'

export const propertylUrl = ({ id }: { id: string }) => `/property/${id}`
export const keyUrl = ({ id }: { id: string }) => `/key/${id}`

export const loginCancelUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/login/cancel`

export const logoutUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/logout`
