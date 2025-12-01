import { KeyHolderDetails, type KeyHolderStatus, type KeyHolderType } from '@roar/api'

export const keyholderMock: KeyHolderDetails = {
  uuid: 'c0f066c1-3f4e-44fa-870c-171f710e553a',
  identifier: '123456',
  firstName: 'David',
  surname: 'Burton',
  email: 'dawid@gmail.com',
  phone: '+46704419837',
  company: 'ASSA ABLOY',
  department: 'Department 1',
  location: 'Bjurhovda',
  address: {
    street: 'Karlskronavägen 30',
    zipCode: '111 111',
    city: 'Krakow',
  },
  source: 'CWM',
  connectPlusStatus: 'INACTIVE',
  hasKeys: false,
  companyAddress: null,
  job: null,
  language: null,
  mobilePhone: null,
  otherInformation: null,
  title: null,
  domain: {
    uuid: '5099a855-f117-47ce-9007-2bbca2faf13e',
    name: 'Default',
  },
  status: 'ACTIVE' as KeyHolderStatus,
  type: 'EMPLOYEE' as KeyHolderType,
}
