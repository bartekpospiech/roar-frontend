import { http, HttpResponse } from 'msw'

import { systemInfo } from '../constants'

const basePath = 'https://cwm-frontend3-gateway.cliqcwm.aa.st:8082'

export const systemInfoApiMock = () => [
  http.get(`${basePath}/administrator/system-info`, () => {
    return HttpResponse.json(systemInfo)
  }),
]
