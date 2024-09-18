type KeysProps = {
  marking: string
  type: string
  name?: string
  id: number | string
  batteryStatus?: number
  firmwareVersion?: string
  timeInKey?: string
}[]

export const keys: KeysProps = [
  { marking: 'PSM04', type: 'c_key', name: 'PSM04', id: crypto.randomUUID() },
  {
    marking: '1.12',
    type: 'key',
    name: 'Longer key name',
    id: crypto.randomUUID(),
    batteryStatus: 80,
    firmwareVersion: '1.0.0',
    timeInKey: '19-Oct-2024 17:41',
  },
]

export enum Views {
  KEY_BOX = 'topbar.key-box',
}
