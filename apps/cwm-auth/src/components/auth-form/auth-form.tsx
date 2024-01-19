'use client'

import { SettingsIcon } from '@roar/icons'
import { AbsoluteCenter, Alert, Box, Button, Divider, Stack, Text, useControllableState, useDisclosure } from '@roar/ui'

import { PinInputForm } from './pin-input.form'

export const AuthForm = (): JSX.Element => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [value, setValue] = useControllableState({ defaultValue: '' })
  const onAlertClose = () => {
    onClose()
    setValue('')
  }

  return (
    <Stack spacing={{ base: 6, xl: 8 }} data-testid="auth-form">
      <Stack>
        <PinInputForm value={value} setValue={setValue} onOpen={onOpen} />
        <Text color="brand.800" fontSize="sm">
          Forgot your key-pin?
        </Text>
      </Stack>
      <Box pos="relative">
        <Divider my={5} orientation="horizontal" />
        <AbsoluteCenter bg="white" px={2} py={2} borderWidth="1px" borderRadius="full" borderColor="gray.200">
          <Text fontSize="sm" lineHeight={1}>
            or
          </Text>
        </AbsoluteCenter>
      </Box>
      <Button variant="outline" size="md" w="full">
        Key-less Login
      </Button>
      <Alert isOpen={isOpen} onClose={onAlertClose} alertHeader="Log In" icon={SettingsIcon} isCentered>
        <Text color="blackAlpha.700">Confirm log-in with CLIQ Connect</Text>
      </Alert>
    </Stack>
  )
}
