import { fetchSystemInfoLoader } from '@roar/api'
import { Flex, Image, Show, Stack, useMediaQuery } from '@roar/ui'
import { createFileRoute } from '@tanstack/react-router'

import loginImage from '/assets/login.svg'
import { AuthFooter, AuthForm, AuthorizationFooter, AuthorizationHeader, AuthTitle } from '@/components'

const LoginPage = () => {
  const [isLargerThanMd] = useMediaQuery(['(min-width: 1024px)'])

  return (
    <Show when={isLargerThanMd}>
      <Flex h="screen" direction="column" bgColor="brand.100">
        <Flex direction="row" flex="1">
          <Flex w={{ base: '2xl', '2xl': '3xl' }} h="full" p={4} direction="column" bgColor="white">
            <AuthorizationHeader />
            <Flex as="main" align="start" h="full" direction="column" justifyContent="center">
              <Stack mx="auto" maxW="md" gap={{ md: 4, xl: 8 }}>
                <AuthTitle />
                <AuthForm />
                <AuthFooter />
              </Stack>
            </Flex>
          </Flex>
          <Flex justifyContent="center" alignItems="center" flex="1" px={{ base: 6, '2xl': 0 }}>
            <Image src={loginImage} alt="CLIQ Products" maxH="860px" w="auto" />
          </Flex>
        </Flex>
        <AuthorizationFooter />
      </Flex>
    </Show>
  )
}

export const Route = createFileRoute('/')({
  component: LoginPage,
  loader: fetchSystemInfoLoader,
})
