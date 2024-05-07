import { atom } from 'recoil'

export const tagsKeysState = atom<string[]>({
  key: 'tagKeysState',
  default: [],
})
export const KeysState = atom<string>({
  key: 'keysState',
  default: '',
})
