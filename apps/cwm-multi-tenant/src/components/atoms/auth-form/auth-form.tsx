import { Stack } from '@roar/ui'

import { ResetPinPukForm } from '@/components'

import { PinInputForm } from './pin-input.form'

export const AuthForm = (): React.JSX.Element => {
  return (
    <Stack gap={{ base: 4, xl: 8 }} data-testid="auth-form">
      <Stack>
        <PinInputForm />
        <ResetPinPukForm />
      </Stack>
    </Stack>
  )
}
