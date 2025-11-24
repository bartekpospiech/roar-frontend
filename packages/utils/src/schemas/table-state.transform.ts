import { TableParams, TableSingleFilter, TableSingleSearch, tableStateSchema } from './table-state.schema'

const defaultParamsConverter = ({ page, pageSize, sortOrder, sortBy }: TableParams) => {
  return {
    page,
    'page-size': pageSize,
    'sort-order': sortOrder !== 'NONE' ? sortOrder : 'DESC',
    'sort-by': sortBy,
  }
}

export const createTableStateTransform = <T, U, W extends object>(
  searchConverter: (single: TableSingleSearch) => T,
  filterConverter: (single: TableSingleFilter) => U,
  paramsConverter?: (params: TableParams) => W
) => {
  return tableStateSchema.transform(({ filter, search, params }) => {
    const searchData = search.reduce<{ [K in keyof T]?: string }>(
      (result, single) => ({ ...result, ...searchConverter(single) }),
      {}
    )
    const filtersData = filter.reduce<{ [K in keyof U]?: string }>(
      (result, single) => ({ ...result, ...filterConverter(single) }),
      {}
    )

    const data = {
      ...searchData,
      ...filtersData,
    }

    const convertedParams = paramsConverter ? paramsConverter(params) : defaultParamsConverter(params)

    return { data, params: convertedParams }
  })
}
