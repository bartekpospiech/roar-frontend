import { KeyDetails } from '@roar/api'
import { atom } from 'jotai'

export const singleKey = atom<KeyDetails>({} as KeyDetails)
