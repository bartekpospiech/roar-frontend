import { z } from 'zod'

export const cylinderColumnSchema = z.enum(['GROUP', 'LOCATION', 'MARKING', 'NAME', 'TYPE', 'STATUS', 'PENDING_UPDATE'])
export const CylinderColumn = cylinderColumnSchema.enum
export type CylinderColumnType = z.infer<typeof cylinderColumnSchema>

export const keyColumnSchema = z.enum(['TYPE', 'MARKING', 'NAME', 'STATUS', 'HANDED_OUT', 'PENDING_UPDATE'])
export const KeyColumn = keyColumnSchema.enum
export type KeyColumnType = z.infer<typeof keyColumnSchema>

export const propertyColumnSchema = z.enum(['IDENTIFIER', 'NAME', 'LOCATION', 'STREET', 'ZIP_CODE', 'STATUS', 'CITY'])
export const PropertyColumn = propertyColumnSchema.enum
export type PropertyColumnType = z.infer<typeof propertyColumnSchema>

export const keyholderColumnSchema = z.enum([
  'IDENTIFIER',
  'FIRSTNAME',
  'LASTNAME',
  'COMPANY',
  'DEPARTMENT',
  'LOCATION',
  'STREET',
  'ZIP_CODE',
  'CITY',
  'PHONE',
  'MOBILE_PHONE',
  'EMAIL',
  'STATUS',
  'TYPE',
  'LASTREMOTEUPDATEDATETIME',
])
export const KeyholderColumn = keyholderColumnSchema.enum
export type KeyholderColumnType = z.infer<typeof keyholderColumnSchema>
