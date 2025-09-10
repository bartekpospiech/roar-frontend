import { KeyInLocalPd } from '@roar/api'

type BasicInfoType = {
  status: 'SUCCESS' | 'NO_LOCAL_PD_SESSION'
  key1: KeyInLocalPd
  key2: KeyInLocalPd
}

export const basicInfoMock: BasicInfoType = {
  status: 'SUCCESS',
  key1: {
    status: 'SUCCESS',
    uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
    marking: 'Master Key',
    name: 'Master1',
    type: 'MASTER_CKEY',
    bluetoothSupported: false,
  },
  key2: {
    status: 'SUCCESS',
    uuid: 'c931ac83-f912-4ed1-863c-cf54688dd8de',
    marking: 'Sub Master Key',
    name: 'SubMaster1',
    type: 'SUBMASTER_CKEY',
    bluetoothSupported: true,
  },
}
