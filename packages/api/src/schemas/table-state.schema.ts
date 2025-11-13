import { z } from 'zod'

const search = z.array(
  z.object({
    key: z.string(),
    value: z.string(),
  })
)

const filter = z.array(
  z.object({
    name: z.string(),
    values: z.array(z.string()),
  })
)

const params = z.object({
  page: z.number(),
  pageSize: z.number(),
  sortOrder: z.enum(['ASC', 'DESC', 'NONE']),
  sortBy: z.string(),
})

export const tableStateSchema = z.object({
  search,
  filter,
  params,
})

export type TableState = z.infer<typeof tableStateSchema>
export type TableSingleSearch = TableState['search'][number]
export type TableSingleFilter = TableState['filter'][number]
export type TableParams = TableState['params']
