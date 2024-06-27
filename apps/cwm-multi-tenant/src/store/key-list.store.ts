import { atom } from 'recoil'

export const tagsKeysState = atom<string[]>({
  key: 'tagKeysState',
  default: [],
})
export const keysState = atom<string>({
  key: 'keysState',
  default: '',
})
