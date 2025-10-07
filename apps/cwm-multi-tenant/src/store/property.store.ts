import { PropertyDetails } from '@roar/api'
import { atom } from 'jotai'

export const singleProperty = atom<PropertyDetails>({} as PropertyDetails)
