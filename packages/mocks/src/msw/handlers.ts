import { http, HttpResponse } from 'msw'
import { keyholderFactory } from '../factories/keyholder-factory'
import { RequestMatcher } from './request-matcher'
import { keyHolderResult } from '../collections/keyholder.collection'
import { withTable } from './middleware'
import { KeyHolderStatus } from '@roar/api'

export const handlers = [
  http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.build())),
  http.post(
    RequestMatcher.KEYHOLDER_LIST,
    withTable(async ({ page, pageSize, sortBy, sortOrder, body }) => {
      const getOrderByKey = () => {
        switch (sortBy) {
          case 'IDENTIFIER':
            return 'identifier'
          case 'FIRSTNAME':
            return 'firstName'
          case 'LASTNAME':
            return 'surname'
          case 'LASTREMOTEUPDATEDATETIME':
            return 'lastRemoteUpdateDateTime'
          default:
            return 'IDENTIFIER'
        }
      }

      const orderBy = {
        [getOrderByKey()]: sortOrder === 'ASC' ? 'asc' : 'desc',
      }

      const filtered = keyHolderResult.findMany(
        q => {
          const { statuses, types, ...search } = body

          const searchPredicates = Object.entries(search)
            .map(([key, startsWithValue]) => ({
              [key]: (value: string) => value.startsWith(startsWithValue),
            }))
            .reduce((predicates, single) => ({ ...predicates, ...single }), {})

          const withSearch = q.where(searchPredicates)
          const withStatus = statuses?.includes(KeyHolderStatus.DEACTIVATED)
            ? withSearch.and({ status: 'DEACTIVATED' })
            : withSearch.and({ status: 'ACTIVE' })
          return withStatus
        },
        { orderBy }
      )

      const count = filtered.length

      const start = (page - 1) * pageSize
      const end = start + pageSize
      const result = filtered.slice(start, end)

      return HttpResponse.json({ keyHolders: result }, { headers: { 'x-total-count': String(count) } })
    })
  ),
]
