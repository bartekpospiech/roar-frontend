import { SearchKeyHolderRequest } from '@roar/api'
import { HttpResponse, JsonBodyType, ResponseResolver } from 'msw'
import z from 'zod'

const tableParams = z.object({
  page: z.number(),
  pageSize: z.number(),
  sortBy: z.string(),
  sortOrder: z.enum(['ASC', 'DESC']),
})

type WithTableResolver = (
  table: {
    body: SearchKeyHolderRequest
  } & z.infer<typeof tableParams>
) => Promise<HttpResponse<JsonBodyType>>

export const withTable =
  (resolver: WithTableResolver): ResponseResolver =>
  async ({ request }) => {
    const url = new URL(request.url)

    const parsed = tableParams.parse({
      page: Number(url.searchParams.get('page') || 1),
      pageSize: Number(url.searchParams.get('page-size') || 10),
      sortBy: url.searchParams.get('sort-by'),
      sortOrder: url.searchParams.get('sort-order'),
    })

    const body = (await request.json()) as SearchKeyHolderRequest

    return resolver({ ...parsed, body })
  }
