import { atom } from 'recoil'

export const tagsPropertiesState = atom<string[]>({
  key: 'tagPropertiesState',
  default: [],
})
export const propertiesState = atom<string>({
  key: 'propertiesState',
  default: '',
})
