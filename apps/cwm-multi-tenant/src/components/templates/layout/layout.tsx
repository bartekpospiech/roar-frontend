import { Flex, Spinner } from '@roar/ui'
import { Suspense } from 'react'
import { Await, Outlet } from 'react-router-dom'

import { Footer, Navbar, Topbar } from '@/components'

export const Layout = (): JSX.Element => {
  return (
    <Flex bgColor="blackAlpha.100" justifyContent="center" height="100vh" overflow="hidden">
      <Flex bg="blackAlpha.100" flex="1">
        <Navbar />
        <Flex direction="column" flex="1" height="100vh" overflow="hidden">
          <Topbar />
          <Flex as="main" flex="1" overflowY="auto">
            <Suspense fallback={<Spinner size="xs" />}>
              <Await resolve={true}>
                <Outlet />
              </Await>
            </Suspense>
          </Flex>
          <Footer />
        </Flex>
      </Flex>
    </Flex>
  )
}
