import z from 'zod'
import { TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case 'IDENTIFIER':
      return { identifier: value }
    case 'NAME':
      return { name: value }
    case 'LOCATION':
      return { location: value }
    case 'ZIP_CODE':
      return { zipCode: value }
    case 'CITY':
      return { city: value }
    case 'STREET':
      return { street: value }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case 'STATUS':
      return { status: values }
    default:
      return {}
  }
}

export const propertyTableTransform = createTableStateTransform(convertSearch, convertFilter)

export type PropetyTableTransform = z.infer<typeof propertyTableTransform>
