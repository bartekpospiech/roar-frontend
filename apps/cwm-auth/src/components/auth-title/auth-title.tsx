import { Heading, Stack, Text } from '@roar/ui'

export const AuthTitle = () => (
  <Stack spacing={3} data-testid="auth-form.title">
    <Text fontSize="4xl">Welcome to</Text>
    <Heading as="h1" data-testid="auth-form.title.heading">
      CLIQ Web Manager
    </Heading>
  </Stack>
)
