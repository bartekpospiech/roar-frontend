import { Box, Flex, Image, Show, Spinner } from '@roar/ui'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'

import { AuthorizationFooter, AuthorizationHeader } from '@/components'
import { basePath } from '@/constants'
import { useSystemInfo } from '@/hooks'

export const AuthLayout = (): JSX.Element => {
  const { data, isError, isPending } = useSystemInfo()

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
    return <div>Something went wrong</div>
  }

  return (
    <Show above="md">
      <Flex h="screen" direction="column" bgColor="brand.100">
        <Flex direction="row" flex="1">
          <Flex w={{ base: '2xl', '2xl': '3xl' }} h="full" p={4} direction="column" bgColor="white">
            <AuthorizationHeader />
            <Outlet />
          </Flex>
          <Flex justifyContent="center" alignItems="center" flex="1" px={{ base: 6, '2xl': 0 }}>
            <Image src={`/${basePath}/assets/login.svg`} alt="CLIQ Products" maxW="527" maxH="595px" w="full" />
          </Flex>
        </Flex>
        <AuthorizationFooter />
      </Flex>
    </Show>
  )
}
