import { loginInit, LoginUrlProps } from '@roar/api'
import { useToast } from '@roar/ui'
import { useMutation } from '@tanstack/react-query'

import { mutationKeys } from './keys'

type LoginInitRequest = {
  pin: string
} & LoginUrlProps

export const useLogin = async ({ pin, operatingCompanyCode, systemName, cKeyMarking }: LoginInitRequest) => {
  const toast = useToast()
  const { data, error, status, isError, isSuccess, isPending, mutateAsync } = useMutation({
    mutationFn: () => loginInit({ pin, operatingCompanyCode, systemName, cKeyMarking }),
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

  return { data, error, status, isError, isSuccess, isPending, loginInitMutation: mutateAsync }
}
