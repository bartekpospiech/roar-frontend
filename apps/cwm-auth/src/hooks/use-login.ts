import { loginInit } from '@roar/api'
import { useToast } from '@roar/ui'
import { useMutation } from '@tanstack/react-query'

import { mutationKeys } from './keys'

type LoginInitRequest = {
  pin: string
}

export const useLogin = async ({ pin }: LoginInitRequest) => {
  const toast = useToast()
  const { data, error, status, isError, isSuccess, isPending, mutate } = useMutation({
    mutationFn: () => loginInit({ pin }),
    onError: (error, variables, context) => {
      console.error('Login failed', { error, variables, context })
      toast({
        title: error.name,
        description: error.message,
        status: 'error',
      })
    },
    onSuccess: (data, variables, context) => {
      console.info('Login initiated', { data, variables, context })
    },
    throwOnError: true,
    mutationKey: [mutationKeys.LOGIN],
  })

  return { data, error, status, isError, isSuccess, isPending, mutate }
}
