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

export const extendedInfoMock = { status: 'EMPTY_SLOT' }

export const keyDetailsMock = {
  uuid: 'dae1a397-d90e-4388-9f92-b43f4f732015',
  marking: 'ConKey15',
  name: 'ConnectKey15',
  secondMarking: '',
  assignedTo: null,
  status: 'IN_STOCK',
  type: 'DYNAMIC',
  bluetoothSupported: true,
  firmwareVersion: '16.3.6124',
  currentLoalSize: 0,
  maxLoalSize: 100,
}
