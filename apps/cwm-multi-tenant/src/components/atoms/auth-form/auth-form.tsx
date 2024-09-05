import { Stack, useControllableState } from '@roar/ui'

import { ResetPinPukForm } from '@/components'

import { PinInputForm } from './pin-input.form'

export const AuthForm = (): JSX.Element => {
  const [value, setValue] = useControllableState({ defaultValue: '' })

  return (
    <Stack spacing={{ base: 4, xl: 8 }} data-testid="auth-form">
      <Stack>
        <PinInputForm value={value} setValue={setValue} />
        <ResetPinPukForm />
      </Stack>
    </Stack>
  )
}
