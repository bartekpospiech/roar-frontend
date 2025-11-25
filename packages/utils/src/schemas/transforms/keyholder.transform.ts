import z from 'zod'
import { TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'
import { KeyholderColumn, KeyholderColumnType } from '../table-column.enum'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case KeyholderColumn.IDENTIFIER:
      return { identifier: value }
    case KeyholderColumn.FIRSTNAME:
      return { firstName: value }
    case KeyholderColumn.LASTNAME:
      return { surname: value }
    case KeyholderColumn.COMPANY:
      return { company: value }
    case KeyholderColumn.DEPARTMENT:
      return { department: value }
    case KeyholderColumn.LOCATION:
      return { location: value }
    case KeyholderColumn.STREET:
      return { street: value }
    case KeyholderColumn.ZIP_CODE:
      return { zipCode: value }
    case KeyholderColumn.CITY:
      return { city: value }
    case KeyholderColumn.PHONE:
      return { phone: value }
    case KeyholderColumn.EMAIL:
      return { phone: value }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case KeyholderColumn.STATUS:
      return { statuses: values }
    default:
      return {}
  }
}

export const keyholderTableTransform = createTableStateTransform(convertSearch, convertFilter)
export type KeyholderTableTransform = z.infer<typeof keyholderTableTransform>
