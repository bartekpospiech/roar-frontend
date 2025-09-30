import { Flex, Stack } from '@roar/ui'

import { AuthFooter, AuthForm, AuthTitle } from '../../components'

const Login = (): React.JSX.Element => {
  return (
    <Flex as="main" align="start" h="full" direction="column" justifyContent="center">
      <Stack mx="auto" maxW="md" gap={{ md: 4, xl: 8 }}>
        <AuthTitle />
        <AuthForm />
        <AuthFooter />
      </Stack>
    </Flex>
  )
}

export default Login
