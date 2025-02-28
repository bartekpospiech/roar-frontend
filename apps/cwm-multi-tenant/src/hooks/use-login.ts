import { loginInit, loginStatus } from '@roar/api'
import { useControllableState, useToast } from '@roar/ui'
import { errorCodes } from '@roar/utils'
import { useNavigate } from 'react-router-dom'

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
