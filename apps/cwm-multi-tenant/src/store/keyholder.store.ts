import { Keyholder } from '@roar/api'
import { atom } from 'jotai'

export const singleKeyholder = atom<Keyholder>({} as Keyholder)
