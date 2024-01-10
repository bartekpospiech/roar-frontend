'use client'

import { SettingsIcon } from '@roar/icons'
import { AbsoluteCenter, Alert, Box, Button, Divider, Stack, Text, useControllableState, useDisclosure } from '@roar/ui'

import { PinInputForm } from './pin-input.form'

export const AuthForm = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [value, setValue] = useControllableState({ defaultValue: '' })
  const onAlertClose = () => {
    onClose()
    setValue('')
  }

  return (
    <Stack spacing={8} mt={20} data-testid="auth-form">
      <Text data-testid="auth-form.label">Enter key-pin to login with C-key</Text>
      <Stack>
        <PinInputForm value={value} setValue={setValue} onOpen={onOpen} />
        <Text color="brand.800" fontSize="sm">
          Forgot your key-pin?
        </Text>
      </Stack>
      <Box pos="relative">
        <Divider my={6} orientation="horizontal" borderColor="blackAplha.900" />
        <AbsoluteCenter bg="white" px="4">
          <Text fontSize="sm">or</Text>
        </AbsoluteCenter>
      </Box>
      <Button variant="outline" size="md" w="100%">
        <Text color="brand.800" fontWeight="semibold">
          Key-less Login
        </Text>
      </Button>
      <Alert isOpen={isOpen} onClose={onAlertClose} alertHeader="Log In" icon={SettingsIcon} isCentered>
        <Text color="blackAlpha.700">Confirm log-in with CLIQ Connect</Text>
      </Alert>
    </Stack>
  )
}
