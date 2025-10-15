import z, { ZodType } from 'zod'
import { commonParamsSchema } from './search-common'
import { CylinderColumn } from '@roar/utils'
import { CylinderStatus, SearchCylindersRequest } from '../types'

export const cylinderSortBySchema = z.enum(CylinderColumn).extract(['MARKING', 'NAME', 'LOCATION', 'GROUP'])

const paramsSchema = commonParamsSchema.extend({
  sortBy: cylinderSortBySchema.catch(CylinderColumn.MARKING),
})

const dataSchema: ZodType<SearchCylindersRequest> = z.object({
  marking: z.string().optional(),
  name: z.string().optional(),
  location: z.string().optional(),
  group: z.string().optional(),
  statuses: z.array(z.enum(CylinderStatus)).optional(),
  propertyUuid: z.string().length(36).optional(),
})

export const searchCylindersSchema = z.object({
  params: paramsSchema.catch({
    page: 1,
    pageSize: 10,
    sortOrder: 'DESC',
    sortBy: CylinderColumn.MARKING,
  }),
  data: dataSchema.catch({}),
})

export type SearchCylinders = z.infer<typeof searchCylindersSchema>
export type SearchCylindersData = z.infer<typeof dataSchema>
export type SearchCylindersParams = z.infer<typeof paramsSchema>
