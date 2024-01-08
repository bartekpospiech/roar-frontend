import { Box, Flex, Logo, Providers } from '@roar/ui'
import { Noto_Sans } from 'next/font/google'

import type { Metadata } from 'next'

import { Footer } from '@/components'

import ReactQueryProvider from './react-query-provider'

const notoSans = Noto_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CWM Auth',
  description: 'Authentication module for CWM',
}

const RootLayout = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <html lang="en">
    <body className={notoSans.className}>
      <Providers>
        <Flex h="screen">
          <Flex w={['100%', '100%', '75%', '50%']} h="full" p={4} direction="column">
            <Logo theme="dark" />
            <ReactQueryProvider>{children}</ReactQueryProvider>
            <Footer />
          </Flex>
          <Box w={[0, 0, '25%', '50%']} bgColor="blackAlpha.100" />
        </Flex>
      </Providers>
    </body>
  </html>
)

export default RootLayout
