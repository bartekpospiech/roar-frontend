import { Flex, Image, Show, useMediaQuery } from '@roar/ui'
import { PropsWithChildren } from 'react'

import { AuthorizationFooter, AuthorizationHeader } from '@/components'

import loginImage from '/assets/login.svg'

export const AuthLayout = ({ children }: PropsWithChildren) => {
  const [isLargerThanMd] = useMediaQuery(['(min-width: 1024px)'])

  return (
    <Show when={isLargerThanMd}>
      <Flex h="screen" direction="column" bgColor="brand.100">
        <Flex direction="row" flex="1">
          <Flex w={{ base: '2xl', '2xl': '3xl' }} h="full" p={4} direction="column" bgColor="white">
            <AuthorizationHeader />
            {children}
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
