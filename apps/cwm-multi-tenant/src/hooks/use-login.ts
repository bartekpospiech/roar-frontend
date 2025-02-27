import { loginInit, loginStatus } from '@roar/api'
import { useToast } from '@roar/ui'
import { errorCodes } from '@roar/utils'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const useLogin = () => {
  const [loading, setLoading] = useState(false)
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
                    navigate('/dashboard')
                    clearInterval(loginStatusLoop)
                    setLoading(false)
                  }
                })
                .catch(() => {
                  setLoading(false)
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
