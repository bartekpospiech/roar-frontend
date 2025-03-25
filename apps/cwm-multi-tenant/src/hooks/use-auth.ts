import { loginInit, loginStatus, logout } from '@roar/api'
import { useControllableState } from '@roar/ui'
import { toaster } from '@roar/ui-v2'
import { cookieService, errorCodes } from '@roar/utils'
import { useNavigate } from 'react-router-dom'

import { basePath } from '@/constants'

export const useLogin = () => {
  const [loading, setLoading] = useControllableState({
    defaultValue: false,
  })
  const navigate = useNavigate()

  const handleSubmit = async (value: string) => {
    setLoading(true)
    await loginInit({ pin: value })
      .then(data => {
        if (data) {
          const loginStatusLoop = setInterval(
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
                    clearInterval(loginStatusLoop)
                    setLoading(false)
                  }
                  if (data && data.state === 'AUTHENTICATED') {
                    clearInterval(loginStatusLoop)
                    setLoading(false)
                    cookieService.set('AUTHENTICATED', data.state)
                    navigate('/dashboard')
                  }
                })
                .catch(() => {
                  clearInterval(loginStatusLoop)
                  setLoading(false)
                  toaster.create({
                    description: errorCodes('CWM.500').description,
                    type: 'error',
                    duration: 3500,
                    meta: {
                      closable: true,
                    },
                    onStatusChange: ({ status }: { status: string }) => {
                      status === 'unmounted' && navigate(0)
                    },
                  })
                }),
            3000
          )
        }
      })
      .catch(() => {
        setLoading(false)
      })
  }

  return { handleSubmit, loading }
}

export const useLogout = () => {
  const [isLoggingOut, setIsLoggingOut] = useControllableState({
    defaultValue: false,
  })

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      sessionStorage.clear()
      cookieService.remove('AUTHENTICATED')
      window.location.pathname = `/${basePath}/`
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
