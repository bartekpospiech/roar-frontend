import { atom } from 'recoil'

export const searchFormState = atom<string[]>({
  key: 'searchFormState',
  default: [],
})
