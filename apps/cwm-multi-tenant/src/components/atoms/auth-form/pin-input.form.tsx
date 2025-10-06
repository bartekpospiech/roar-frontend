import { useTranslation } from '@roar/locales'
import { Button, Flex, Form, PinInput, Tooltip } from '@roar/ui'
import { FormEvent, useRef, useState } from 'react'

import { useLogin } from '@/hooks'

export const PinInputForm = () => {
  const { t } = useTranslation()
  const { handleSubmit, loading } = useLogin()
  const [value, setValue] = useState('')

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleSubmit(value)
  }

  const buttonRef = useRef<HTMLButtonElement>(null)
  const mksType = sessionStorage.getItem('mksType') || 'STANDARD'

  return (
    <Form onSubmit={handleLogin} id="pin-input-form">
      <Flex direction="column" gap={10}>
        <PinInput
          id="pin-input"
          label={t('forms.enter_key_pin')}
          fields={6}
          type="alphanumeric"
          value={value}
          onChange={setValue}
          onValueComplete={() => buttonRef.current?.focus()}
        />
        <Tooltip content={t('error_codes.invalid_mks_type')} disabled={mksType === 'MULTI_TENANT'}>
          <Button
            variant="solid"
            size="md"
            w="100%"
            type="submit"
            disabled={value.length !== 6 || mksType !== 'MULTI_TENANT'}
            loading={loading}
            ref={buttonRef}
            form="pin-input-form"
          >
            {t('continue')}
          </Button>
        </Tooltip>
      </Flex>
    </Form>
  )
}
