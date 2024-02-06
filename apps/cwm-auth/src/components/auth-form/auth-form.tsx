import { AbsoluteCenter, Box, Button, Divider, Stack, Text, useControllableState } from '@roar/ui'
import { useTranslation } from '@roar/locales'

import { ResetPinPukForm } from '@/components'

import { PinInputForm } from './pin-input.form'

export const AuthForm = (): JSX.Element => {
  const [value, setValue] = useControllableState({ defaultValue: '' })
  const { t } = useTranslation()

  return (
    <Stack spacing={{ base: 6, xl: 8 }} data-testid="auth-form">
      <Stack>
        <PinInputForm value={value} setValue={setValue} />
        <ResetPinPukForm />
      </Stack>
      <Box pos="relative">
        <Divider my={5} orientation="horizontal" />
        <AbsoluteCenter bg="white" px={2} py={2} borderWidth="1px" borderRadius="full" borderColor="gray.200">
          <Text fontSize="sm" lineHeight={1}>
            {t('or')}
          </Text>
        </AbsoluteCenter>
      </Box>
      <Button variant="outline" size="md" w="full">
        {t('key_less_login')}
      </Button>
    </Stack>
  )
}
