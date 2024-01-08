'use client'

import { AbsoluteCenter, Box, Button, Divider, PinInput, Stack, Text } from '@roar/ui'

export const AuthForm = () => (
  <Stack spacing={6} mt={20} data-testid="auth-form">
    <Text data-testid="auth-form.label">Enter key-pin to login with C-key</Text>
    <PinInput id="pin-input" variant="outline" fields={6} onComplete={value => console.info(value)} />
    <Box pos="relative">
      <Divider my={8} orientation="horizontal" borderColor="blackAplha.900" />
      <AbsoluteCenter bg="white" px="4">
        <Text fontSize="sm">or</Text>
      </AbsoluteCenter>
    </Box>
    <Button variant="outline" size="md" w="100%">
      <Text color="brand.800" fontWeight="semibold">
        Key-less Login
      </Text>
    </Button>
  </Stack>
)
