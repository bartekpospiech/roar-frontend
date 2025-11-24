import z from 'zod'
import { TableSingleFilter, TableSingleSearch } from '../table-state.schema'
import { createTableStateTransform } from '../table-state.transform'
import { CylinderColumn } from '../table-column.enum'

const convertSearch = ({ key, value }: TableSingleSearch) => {
  switch (key) {
    case CylinderColumn.GROUP:
      return { group: value }
    case CylinderColumn.LOCATION:
      return { location: value }
    case CylinderColumn.MARKING:
      return { marking: value }
    case CylinderColumn.NAME:
      return { name: value }
    default:
      return {}
  }
}

const convertFilter = ({ name, values }: TableSingleFilter) => {
  switch (name) {
    case CylinderColumn.STATUS:
      return { statuses: values }
    default:
      return {}
  }
}

export const cylinderTableTransform = createTableStateTransform(convertSearch, convertFilter)
export type CylinderTableTransform = z.infer<typeof cylinderTableTransform>
