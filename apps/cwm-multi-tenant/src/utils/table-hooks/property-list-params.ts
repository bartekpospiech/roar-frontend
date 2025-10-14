import z from 'zod'

import { tableParamsSchema } from './table-params'

export const propertyListParamsSchema = tableParamsSchema.extend({
  sortBy: z.enum(['IDENTIFIER', 'NAME', 'STREET', 'LOCATION', 'CITY', 'ZIP_CODE']).catch('IDENTIFIER'),
  identifier: z.string().catch(''),
  name: z.string().catch(''),
  street: z.string().catch(''),
  statuses: z.array(z.enum(['IN_STOCK', 'INSTALLED', 'BROKEN'])).catch([]),
})

export type PropertyListParams = z.infer<typeof propertyListParamsSchema>
