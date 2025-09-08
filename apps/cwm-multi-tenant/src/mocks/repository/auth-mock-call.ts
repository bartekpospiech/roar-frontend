import { http, HttpResponse } from 'msw'

import { systemInfo } from '../constants'

export const systemInfoApiMock = () => [
  http.get('*/administrator/system-info', () => {
    return HttpResponse.json(systemInfo)
  }),
]
