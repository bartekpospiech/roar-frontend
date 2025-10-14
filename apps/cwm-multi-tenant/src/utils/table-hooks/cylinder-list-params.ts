import z from 'zod'

import { tableParamsSchema } from './table-params'

export const cylinderListParamsSchema = tableParamsSchema.extend({
  sortBy: z.enum(['MARKING', 'NAME', 'LOCATION', 'GROUP', 'LINE_NUMBER']).catch('MARKING'),
  marking: z.string().catch(''),
  name: z.string().catch(''),
  location: z.string().catch(''),
  group: z.string().catch(''),
  statuses: z.array(z.enum(['IN_STOCK', 'INSTALLED', 'BROKEN'])).catch([]),
})

export type CylinderListParams = z.infer<typeof cylinderListParamsSchema>
