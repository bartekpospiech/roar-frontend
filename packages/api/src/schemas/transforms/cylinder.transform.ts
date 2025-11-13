import z from 'zod'
import { TableParams, TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case 'GROUP':
      return { group: value }
    case 'LOCATION':
      return { location: value }
    case 'MARKING':
      return { marking: value }
    case 'NAME':
      return { name: value }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case 'STATUS':
      return { statuses: values }
    default:
      return {}
  }
}

export const cylinderTableTransform = createTableStateTransform(convertSearch, convertFilter)

export type CylinderTableTransform = z.infer<typeof cylinderTableTransform>
