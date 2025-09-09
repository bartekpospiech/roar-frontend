import { Box, Flex, Image, Show, Spinner, useMediaQuery } from '@roar/ui'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'

import { AuthorizationFooter, AuthorizationHeader } from '@/components'
import { useSystemInfo } from '@/hooks'

import loginImage from '/assets/login.svg'

export const AuthLayout = (): JSX.Element => {
  const { data, isError, isPending } = useSystemInfo()
  const [isLargerThanMd] = useMediaQuery(['(min-width: 1024px)'])

  useEffect(() => {
    if (data) {
      localStorage.setItem('systemInfo', JSON.stringify(data))
    }
  }, [data])

  if (isPending) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

  if (isError) {
    return (
      <Flex justifyContent="center" alignItems="center" h="screen">
        Something went wrong, please try to use different browser.
      </Flex>
    )
  }

  return (
    <Show when={isLargerThanMd}>
      <Flex h="screen" direction="column" bgColor="brand.100" id="test">
        <Flex direction="row" flex="1">
          <Flex w={{ base: '2xl', '2xl': '3xl' }} h="full" p={4} direction="column" bgColor="white">
            <AuthorizationHeader />
            <Outlet />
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
