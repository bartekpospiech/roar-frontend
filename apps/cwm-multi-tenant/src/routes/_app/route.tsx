import { sessionQuery } from '@roar/api'
import { Flex } from '@roar/ui'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import { Footer, Navbar, Topbar } from '@/components'

const AppLayout = () => {
  return (
    <Flex bgColor="blackAlpha.100" justifyContent="center" height="100vh" overflow="hidden">
      <Flex bg="blackAlpha.100" flex="1" grow="1" maxW="full" overflow="hidden" w="full">
        <Navbar />
        <Flex direction="column" flex="1" height="100vh" overflow="hidden" shrink="2">
          <Topbar />
          <Flex as="main" flex="1" overflowY="auto">
            <Outlet />
          </Flex>
          <Footer />
        </Flex>
      </Flex>
    </Flex>
  )
}

export const Route = createFileRoute('/_app')({
  beforeLoad: async ({ context: { queryClient, user } }) => {
    try {
      const session = await queryClient.fetchQuery(sessionQuery())
      user.setAdministratorSession(session)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw redirect({ to: '/' })
    }
  },
  component: AppLayout,
})
