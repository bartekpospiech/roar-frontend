import z, { ZodType } from 'zod'

import { commonParamsSchema } from './search-common'
import { KeyColumn } from '@roar/utils'
import { CLIQConnectKey, KeyType, SearchKeysRequest, Status } from '../types'

export const keySortBySchema = z.enum(KeyColumn).extract(['MARKING', 'NAME', 'STATUS', 'HANDED_OUT'])

const paramsSchema = commonParamsSchema.extend({
  sortBy: keySortBySchema.catch(KeyColumn.MARKING),
})

const dataSchema: ZodType<SearchKeysRequest> = z.object({
  marking: z.string().optional(),
  name: z.string().optional(),
  assignedTo: z
    .object({
      firstName: z.string().optional(),
    })
    .optional(),
  types: z.array(z.enum(KeyType)).optional(),
  cliqConnectKeys: z.array(z.enum(CLIQConnectKey)).optional(),
  statuses: z.array(z.enum(Status)).optional(),
})

export const searchKeysSchema = z.object({
  params: paramsSchema.catch({
    page: 1,
    pageSize: 10,
    sortOrder: 'DESC',
    sortBy: KeyColumn.MARKING,
  }),
  data: dataSchema.catch({}),
})

export type SearchKeys = z.infer<typeof searchKeysSchema>
export type SearchKeysData = z.infer<typeof dataSchema>
export type SearchKeysParams = z.infer<typeof paramsSchema>
