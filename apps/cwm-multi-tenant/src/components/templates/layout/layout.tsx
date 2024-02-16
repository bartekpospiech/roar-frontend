import { Flex } from '@roar/ui'
import { PropsWithChildren } from 'react'

import { Footer, Navbar, Topbar } from '@/components'

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <Flex bg="blackAlpha.100" flex="1">
      <Navbar />
      <Flex direction="column" flex="1">
        <Topbar />
        {children}
        <Footer />
      </Flex>
    </Flex>
  )
}
