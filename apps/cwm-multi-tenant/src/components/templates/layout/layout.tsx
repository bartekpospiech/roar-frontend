import { Flex, Spinner } from '@roar/ui'
import { PropsWithChildren, Suspense } from 'react'

import { Footer, Navbar, Topbar } from '@/components'

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <Flex bgColor="blackAlpha.100" justifyContent="center" height="100vh" overflow="hidden">
      <Flex bg="blackAlpha.100" flex="1" grow="1" maxW="full" overflow="hidden" w="full">
        <Navbar />
        <Flex direction="column" flex="1" height="100vh" overflow="hidden" shrink="2">
          <Topbar />
          <Flex as="main" flex="1" overflowY="auto">
            <Suspense fallback={<Spinner size="xs" />}>{children}</Suspense>
          </Flex>
          <Footer />
        </Flex>
      </Flex>
    </Flex>
  )
}
