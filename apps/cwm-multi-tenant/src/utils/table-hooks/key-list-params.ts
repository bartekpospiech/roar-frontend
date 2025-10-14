import z from 'zod'

import { tableParamsSchema } from './table-params'

export const keyListParamsSchema = tableParamsSchema.extend({
  sortBy: z.enum(['MARKING', 'NAME', 'STATUS', 'HANDED_OUT', 'SECOND_MARKING', 'LINE_NUMBER']).catch('MARKING'),
  marking: z.string().catch(''),
  name: z.string().catch(''),
  handedOutTo: z
    .object({
      firstName: z.string().catch(''),
    })
    .catch({
      firstName: '',
    }),
  types: z.array(z.enum(['NORMAL', 'QUARTZ', 'DYNAMIC', 'MECHANICAL'])).catch([]),
  cliqConnectKeys: z.array(z.enum(['CLIQ_CONNECT_KEY', 'NON_CLIQ_CONNECT_KEY'])).catch([]),
  statuses: z.array(z.enum(['HANDED_OUT', 'IN_STOCK', 'LOST', 'BROKEN'])).catch([]),
})

export type KeyListParams = z.infer<typeof keyListParamsSchema>
