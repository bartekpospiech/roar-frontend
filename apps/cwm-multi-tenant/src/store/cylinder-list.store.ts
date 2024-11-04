import { atom } from 'recoil'

export const tagsCylindersState = atom<string[]>({
  key: 'tagCylindersState',
  default: [],
})
export const cylindersState = atom<string>({
  key: 'cylindersState',
  default: '',
})
