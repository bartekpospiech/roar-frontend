import { TableState, tableStateSchema } from '@roar/api'

export const validateSearchWithDeafults = (search: Record<string, unknown>, deafults: TableState) => {
  const result = tableStateSchema.safeParse(search)
  return result.success ? result.data : tableStateSchema.parse(deafults)
}
