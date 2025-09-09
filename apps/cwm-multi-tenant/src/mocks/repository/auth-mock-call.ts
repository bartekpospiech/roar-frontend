import { http, HttpResponse } from 'msw'

import { systemInfo } from '../constants'

export const systemInfoApiMock = () => [
  http.get('*/administrator/system-info', () => {
    return HttpResponse.json(systemInfo)
  }),
]

export const loginInitApiMock = () => [
  http.post('*/login/init', ({ request }) => {
    const { pin } = JSON.parse(request.body as unknown as string) as { pin: string }
    if (pin === '123456') {
      return HttpResponse.json({ interactionRequestId: 'valid-id' })
    } else {
      return HttpResponse.json({ message: 'Invalid PIN' }, { status: 400 })
    }
  }),
]

export const loginStatusApiMock = () => [
  http.post('*/login/status', ({ request }) => {
    const { interactionRequestId } = JSON.parse(request.body as unknown as string) as { interactionRequestId: string }
    if (interactionRequestId === 'valid-id') {
      return HttpResponse.json({
        authenticated: true,
        user: {
          id: 1,
          username: 'testuser',
          roles: ['USER'],
        },
      })
    } else if (interactionRequestId === 'pending-id') {
      return HttpResponse.json({ authenticated: false })
    } else {
      return HttpResponse.json({ message: 'Invalid interaction request ID' }, { status: 400 })
    }
  }),
]
