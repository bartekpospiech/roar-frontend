import z from 'zod'
import { TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'
import { PropertyColumn } from '../table-column.enum'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case PropertyColumn.IDENTIFIER:
      return { identifier: value }
    case PropertyColumn.NAME:
      return { name: value }
    case PropertyColumn.LOCATION:
      return { location: value }
    case PropertyColumn.ZIP_CODE:
      return { zipCode: value }
    case PropertyColumn.CITY:
      return { city: value }
    case PropertyColumn.STREET:
      return { street: value }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case PropertyColumn.STATUS:
      return { status: values }
    default:
      return {}
  }
}

export const propertyTableTransform = createTableStateTransform(convertSearch, convertFilter)
export type PropetyTableTransform = z.infer<typeof propertyTableTransform>
