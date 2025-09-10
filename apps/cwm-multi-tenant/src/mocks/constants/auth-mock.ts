import { SystemInfo } from '@roar/api'
import { addMonths } from 'date-fns'

export const systemInfo: SystemInfo = {
  aaCompanyCode: 0,
  brandingCode: 0,
  cKeyCertificateExpirationDateTime: addMonths(new Date(), 6).toISOString(),
  cKeyMarking: 'CWM',
  dcsIntegrationEnabled: true,
  mksName: 'Default MKS',
  mksType: 'MULTI_TENANT',
  remoteSystem: true,
}
