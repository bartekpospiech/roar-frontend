import { z } from 'zod'

export const searchSchema = z.array(
  z.object({
    key: z.string(),
    value: z.string(),
  })
)

export const filterSchema = z.array(
  z.object({
    name: z.string(),
    values: z.array(z.string()),
  })
)

export const paramsSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  sortOrder: z.enum(['ASC', 'DESC', 'NONE']),
  sortBy: z.string(),
})

export const tableStateSchema = z.object({
  search: searchSchema,
  filter: filterSchema,
  params: paramsSchema,
})

export type TableState = z.infer<typeof tableStateSchema>
export type TableSingleSearch = z.infer<typeof searchSchema>[number]
export type TableSingleFilter = z.infer<typeof filterSchema>[number]
export type TableParams = z.infer<typeof paramsSchema>
