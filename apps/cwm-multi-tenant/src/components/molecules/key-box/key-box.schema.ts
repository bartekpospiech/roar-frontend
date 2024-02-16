type KeysProps = {
  marking: string
  type: string
  id: number | string
}[]

export const keys: KeysProps = [
  { marking: 'PSM04', type: 'c_key', id: 1 },
  { marking: '1.8', type: 'user_key', id: 2 },
]

export enum Views {
  KEY_BOX = 'topbar.key-box',
}
