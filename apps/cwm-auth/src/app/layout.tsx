import { Flex, Providers } from '@roar/ui'
import { Noto_Sans } from 'next/font/google'

import type { Metadata } from 'next'

import { Footer, Header } from '@/components'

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
        <Flex
          h="screen"
          bgImage="url('/login.webp')"
          bgPosition="center"
          bgRepeat="no-repeat"
          bgColor="brand.800"
          bgSize="cover"
        >
          <Flex w={['full', '2xl', '2xl', '2xl', '2xl', '3xl']} h="full" p={4} direction="column" bgColor="white">
            <Header />
            <ReactQueryProvider>{children}</ReactQueryProvider>
            <Footer />
          </Flex>
        </Flex>
      </Providers>
    </body>
  </html>
)

export default RootLayout
