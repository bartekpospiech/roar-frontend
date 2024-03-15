import type { LoginUrlProps } from '../types'

export const loginInitUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/login/init`

export const loginStatusUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/login/status`

export const loginCancelUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/login/cancel`

export const logoutUrl = ({ operatingCompanyCode, systemName, cKeyMarking }: LoginUrlProps) =>
  `/administrator/operating-company/${operatingCompanyCode}/system/${systemName}/c-key/${cKeyMarking}/logout`
