export type BasicStatus = 'SUCCESS' | 'ERROR'
export type KeyType = 'MASTER_CKEY' | 'SUBMASTER_CKEY' | 'CKEY' | 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'UNKNOWN'
export type BatteryLevel = 'CRITICAL' | 'LOW' | 'NORMAL' | 'EXCELLENT'

export type LocalPdKey = {
  status: 'SUCCESS' | 'UNKNOWN_KEY'
  uuid?: string
  marking?: string
  name?: string
  type?: KeyType
  bluetoothSupported?: boolean
}

export type LocalPdBasic = {
  status: BasicStatus
  key1: LocalPdKey | null
  key2: LocalPdKey | null
}

export type LocalPdExtended = {
  status: BasicStatus
  key2: LocalPdKey | null
  batteryLevel?: BatteryLevel | null
  timeInKey?: string | null
  firmwareVersion?: string | null
  expectedFirmwareVersion?: string | null
}

const makeKey = (overrides: Partial<LocalPdKey> = {}): LocalPdKey => ({
  status: 'SUCCESS',
  uuid: '00000000-0000-0000-0000-000000000000',
  marking: 'Key',
  name: 'Key',
  type: 'CKEY',
  bluetoothSupported: false,
  ...overrides,
})

export const localPdBasicMock = {
  status: 'SUCCESS',
  key1: makeKey({
    uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
    marking: 'MasterCKey',
    name: 'Master1',
    type: 'MASTER_CKEY',
    bluetoothSupported: false,
  }),
  key2: makeKey({
    uuid: 'c931ac83-f912-4ed1-863c-cf54688dd8de',
    marking: 'SubMaster',
    name: 'SubMaster1',
    type: 'SUBMASTER_CKEY',
    bluetoothSupported: false,
  }),
} satisfies LocalPdBasic

export const localPdExtendedMock = {
  status: 'SUCCESS',
  key2: makeKey({
    uuid: 'c931ac83-f912-4ed1-863c-cf54688dd8de',
    marking: 'SubMaster',
    name: 'SubMaster1',
    type: 'SUBMASTER_CKEY',
    bluetoothSupported: false,
  }),
  batteryLevel: 'EXCELLENT',
  timeInKey: '2025-10-04T23:58:20.000Z',
  firmwareVersion: '16.3.6124',
  expectedFirmwareVersion: '16.3.6124',
} satisfies LocalPdExtended
