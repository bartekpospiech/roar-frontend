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
