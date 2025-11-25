import z from 'zod'
import { TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'
import { KeyColumn } from '../table-column.enum'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case KeyColumn.MARKING:
      return { marking: value }
    case KeyColumn.NAME:
      return { name: value }
    case KeyColumn.HANDED_OUT:
      return { handedOutTo: { displayName: value } }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case KeyColumn.TYPE:
      return { types: values }
    case KeyColumn.STATUS:
      return { statuses: values }
    default:
      return {}
  }
}

export const keyTableTransform = createTableStateTransform(convertSearch, convertFilter)
export type KeyTableTransform = z.infer<typeof keyTableTransform>
