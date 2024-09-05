import { Flex, Spinner } from '@roar/ui'
import { Suspense } from 'react'
import { Await, Outlet } from 'react-router-dom'

import { Footer, Navbar, Topbar } from '@/components'

export const Layout = (): JSX.Element => {
  return (
    <Flex bgColor="blackAlpha.100" justifyContent="center">
      <Flex bg="blackAlpha.100" flex="1">
        <Navbar />
        <Flex direction="column" flex="1">
          <Topbar />
          <Suspense fallback={<Spinner size="xs" />}>
            <Await resolve={true}>
              <Outlet />
            </Await>
          </Suspense>
          <Footer />
        </Flex>
      </Flex>
    </Flex>
  )
}
