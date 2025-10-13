import { exitAuthenticated, loginInit, loginStatus, logout } from '@roar/api'
import { toaster } from '@roar/ui'
import { cookieService, errorCodes } from '@roar/utils'
import { useNavigate } from '@tanstack/react-router'
import debounce from 'lodash.debounce'
import { useState } from 'react'

export const useLogin = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (value: string) => {
    setLoading(true)
    await loginInit({ pin: value })
      .then(data => {
        if (data) {
          const debouncedRequestStatus = debounce(
            () =>
              loginStatus({ interactionRequestId: data.interactionRequestId })
                .then(data => {
                  setLoading(true)
                  if (data && data.state === 'ERROR') {
                    toaster.create({
                      description: errorCodes(data.error?.code).description,
                      type: 'error',
                      duration: 5000,
                      meta: {
                        closable: true,
                      },
                    })
                    setLoading(false)
                    return
                  }
                  if (data && data.state === 'AUTHENTICATED') {
                    setLoading(false)
                    cookieService.set('AUTHENTICATED', data.state)
                    navigate({ to: '/dashboard' })
                    return
                  }
                  debouncedRequestStatus()
                })
                .catch(() => {
                  setLoading(false)
                  toaster.create({
                    description: errorCodes('CWM.500').description,
                    type: 'error',
                    duration: 3500,
                    meta: {
                      closable: true,
                    },
                    onStatusChange: ({ status }: { status: string }) => {
                      status === 'unmounted' && navigate({ to: '/', replace: true })
                    },
                  })
                }),
            2000
          )
          debouncedRequestStatus()
          debouncedRequestStatus.flush()
        }
      })
      .catch(() => {
        setLoading(false)
      })
  }

  return { handleSubmit, loading }
}

export const useLogout = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      exitAuthenticated()
    } catch (error) {
      console.error('Logout failed:', error)
      toaster.create({
        description: errorCodes('CWM.500').description,
        type: 'error',
        duration: 3500,
        meta: {
          closable: true,
        },
      })
    } finally {
      setIsLoggingOut(false)
    }
  }
  return { handleLogout, isLoggingOut }
}
