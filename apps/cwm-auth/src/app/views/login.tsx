import { Flex, Stack } from '@roar/ui'

import { AuthFooter, AuthForm, AuthTitle } from '../../components'

export const Login = () => {
  return (
    <Flex as="main" align="start" h="full" pt={24}>
      <Stack mx="auto" maxW="md" spacing={{ md: 4, xl: 8 }}>
        <AuthTitle />
        <AuthForm />
        <AuthFooter />
      </Stack>
    </Flex>
  )
}
