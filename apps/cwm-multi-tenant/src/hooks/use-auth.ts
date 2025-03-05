import { loginInit, loginStatus, logout } from '@roar/api'
import { useControllableState, useToast } from '@roar/ui'
import { errorCodes } from '@roar/utils'
import { useNavigate } from 'react-router-dom'

import { basePath } from '@/constants'

export const useLogin = () => {
  const [loading, setLoading] = useControllableState({
    defaultValue: false,
  })
  const navigate = useNavigate()
  const toast = useToast()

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
                    toast({
                      title: errorCodes(data.error?.code).title,
                      description: errorCodes(data.error?.code).description,
                      status: 'error',
                      duration: 5000,
                      isClosable: true,
                    })
                    clearInterval(loginStatusLoop)
                    setLoading(false)
                  }
                  if (data && data.state === 'AUTHENTICATED') {
                    clearInterval(loginStatusLoop)
                    setLoading(false)
                    navigate('/dashboard')
                  }
                })
                .catch(() => {
                  clearInterval(loginStatusLoop)
                  setLoading(false)
                  toast({
                    title: errorCodes('CWM.500').title,
                    description: errorCodes('CWM.500').description,
                    status: 'error',
                    duration: 3500,
                    isClosable: true,
                    onCloseComplete: () => {
                      navigate(0)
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
  const toast = useToast()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      sessionStorage.clear()
      window.location.pathname = `/${basePath}/`
    } catch (error) {
      console.error('Logout failed:', error)
      toast({
        title: errorCodes('CWM.500').title,
        description: errorCodes('CWM.500').description,
        status: 'error',
        duration: 3500,
        isClosable: true,
      })
    } finally {
      setIsLoggingOut(false)
    }
  }
  return { handleLogout, isLoggingOut }
}
