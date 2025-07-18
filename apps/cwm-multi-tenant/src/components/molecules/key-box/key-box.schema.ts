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
  { marking: 'N/A', type: 'c_key', name: 'N/A', id: crypto.randomUUID() },
  {
    marking: 'N/A',
    type: 'key',
    name: 'N/A',
    id: crypto.randomUUID(),
    batteryStatus: 80,
    firmwareVersion: 'N/A',
    timeInKey: new Date().toLocaleDateString('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  },
]

export enum Views {
  KEY_BOX = 'topbar.key-box',
}
