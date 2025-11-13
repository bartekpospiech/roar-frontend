import z from 'zod'
import { TableParams, TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case 'MARKING':
      return { marking: value }
    case 'NAME':
      return { name: value }
    case 'KEYHOLDER':
      return { handedOutTo: { firstName: value } }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case 'TYPE':
      return { types: values }
    case 'STATUS':
      return { statuses: values }
    default:
      return {}
  }
}

export const keyTableTransform = createTableStateTransform(convertSearch, convertFilter)

export type KeyTableTransform = z.infer<typeof keyTableTransform>
