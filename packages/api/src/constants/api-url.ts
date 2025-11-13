const url = <T extends string>(template: T) => {
  type ParamNames<S> = S extends `${string}{${infer P}}${infer Rest}` ? P | ParamNames<Rest> : never
  type Params = Record<ParamNames<T>, string | number>

  const build = (params: Params) =>
    template.replace(/\{(\w+)\}/g, (_, key: keyof Params) => {
      return String(params[key])
    })

  return { build }
}

const aaCompanyCode = () => sessionStorage.getItem('aaCompanyCode') || ''
const mksName = () => sessionStorage.getItem('mksName') || ''
const cKeyMarking = () => sessionStorage.getItem('cKeyMarking') || ''

//system api urls
export const systemInfoUrl = '/administrator/system-info'
export const systemSessionUrl = () => `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/session`
export const systemSettingsUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/system-settings`
export const notificationsUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/notifications`

//auth api urls
export const loginInitUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/login/init`
export const loginStatusUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/login/status`
export const loginCancelUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/login/cancel`
export const logoutUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/logout`
export const refreshTokenUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/c-key/${cKeyMarking()}/access-token/refresh`

//key api urls
export const editKeyUrl = ({ uuid }: { uuid: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/key/${uuid}`
export const keyListUrl = () => `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/key/search`
export const keyUrl = ({ uuid }: { uuid: string }) =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/key/${uuid}`
export const reportKeyFoundUrl = ({ uuid }: { uuid: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/key/${uuid}/report-found`
export const reportKeyBrokenUrl = ({ uuid }: { uuid: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/key/${uuid}/report-broken`

//property api urls
export const propertyListUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/search`
export const propertyUrl = ({ uuid }: { uuid: string }) =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/${uuid}`
export const editPropertyUrl = ({ uuid }: { uuid: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/${uuid}`
export const resendEmailUrl = ({ uuid, tenant_id }: { uuid: string; tenant_id: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/${uuid}/tenant/${tenant_id}/send-account-activation-email`
export const activateMobileManagerUrl = ({ uuid }: { uuid: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/${uuid}/tenant`
export const deactivateMobileManagerUrl = ({ uuid, tenant_id }: { uuid: string; tenant_id: string }) =>
  `/administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/property/${uuid}/tenant/${tenant_id}/deactivate`

//cylinder api urls
export const cylinderListUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/cylinder/search`
export const cylinderUrl = ({ uuid }: { uuid: string }) =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/cylinder/${uuid}`
export const editCylinderUrl = ({ uuid }: { uuid: string }) =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/cylinder/${uuid}`

//local-pd api urls
export const localPdBasicInfoUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/local-pd/basic-info`
export const localPdExtendedInfoUrl = () =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/local-pd/key2-extended-info`

export const keyholderUrl = ({ uuid }: { uuid: string }) =>
  `administrator/operating-company/${aaCompanyCode()}/system/${mksName()}/keyholder/${uuid}`
