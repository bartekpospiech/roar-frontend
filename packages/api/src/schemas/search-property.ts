import z, { ZodType } from 'zod'

import { commonParamsSchema } from './search-common'
import { PropertyColumn } from '@roar/utils'
import { PropertyStatus, SearchPropertyRequest } from '../types'

export const propertySortBySchema = z
  .enum(PropertyColumn)
  .extract(['IDENTIFIER', 'NAME', 'STREET', 'LOCATION', 'ZIP_CODE'])

const paramsSchema = commonParamsSchema.extend({
  sortBy: propertySortBySchema.catch(PropertyColumn.IDENTIFIER),
})

const dataSchema: ZodType<SearchPropertyRequest> = z.object({
  identifier: z.string().optional(),
  name: z.string().optional(),
  location: z.string().optional(),
  street: z.string().optional(),
  zipCode: z.string().optional(),
  city: z.string().optional(),
  status: z.array(z.enum(PropertyStatus)).optional(),
})

export const searchPropertySchema = z.object({
  params: paramsSchema.catch({
    page: 1,
    pageSize: 10,
    sortOrder: 'DESC',
    sortBy: PropertyColumn.IDENTIFIER,
  }),
  data: dataSchema.catch({}),
})

export type SearchProperty = z.infer<typeof searchPropertySchema>
export type SearchPropertyData = z.infer<typeof dataSchema>
export type SearchPropertyParams = z.infer<typeof paramsSchema>
