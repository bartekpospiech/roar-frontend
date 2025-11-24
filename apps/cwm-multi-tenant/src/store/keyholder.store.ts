import { KeyholderMock } from '@roar/api'
import { atom } from 'jotai'

export const singleKeyholder = atom<KeyholderMock>({} as KeyholderMock)
