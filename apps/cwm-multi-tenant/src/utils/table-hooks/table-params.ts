import z from 'zod'

export const tableParamsSchema = z.object({
  page: z.number().catch(1),
  pageSize: z.number().catch(10),
  sortOrder: z.enum(['ASC', 'DESC']).catch('DESC'),
})
