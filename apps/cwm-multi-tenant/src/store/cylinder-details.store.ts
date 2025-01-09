import { atom } from 'recoil'

export const tagsCylinderActualAccessesState = atom<string[]>({
  key: 'tagsCylinderActualAccessesState',
  default: [],
})
export const cylinderActualAccessesSearchFormState = atom<string>({
  key: 'cylindersAccessesSearchFormState',
  default: '',
})
