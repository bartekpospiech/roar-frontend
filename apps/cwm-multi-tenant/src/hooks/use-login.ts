import { loginInit, loginStatus } from '@roar/api'
import { useToast } from '@roar/ui'
import { errorCodes } from '@roar/utils'
import { useNavigate } from 'react-router-dom'

export const useLogin = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const handleSubmit = async (value: string) => {
    await loginInit({ pin: value }).then(data => {
      if (data) {
        const loginStatusLoop = setInterval(
          () =>
            loginStatus({ interactionRequestId: data.interactionRequestId })
              .then(data => {
                if (data && data.state === 'ERROR') {
                  toast({
                    title: errorCodes(data.error?.code).title,
                    description: errorCodes(data.error?.code).description,
                    status: 'error',
                    duration: 5000,
                    isClosable: true,
                  })
                  clearInterval(loginStatusLoop)
                }
                if (data && data.state === 'AUTHENTICATED') {
                  navigate('/dashboard')
                  clearInterval(loginStatusLoop)
                }
              })
              .catch(error => console.error(error)),
          3000
        )
      }
    })
  }

  return handleSubmit
}
