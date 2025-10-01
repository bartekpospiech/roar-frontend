import { KeyInLocalPd } from '@roar/api'

export type KeyData = {
  key1?: KeyInLocalPd
  key2?: KeyInLocalPd
} & { uuid?: string; marking?: string; type?: string; bluetoothSupported?: boolean }

export type ExtendedKeyInfo = {
  batteryStatus?: string
  firmwareVersion?: string
  expectedFirmwareVersion?: string
  status?: 'SUCCESS' | 'FAILED' | 'WAITING'
  errorMessage?: string
}

export type KeyBoxProps = {
  view?: 'default' | 'compact'
}

export type KeyBoxState = {
  isFetchingExtendedInfo: boolean
}
