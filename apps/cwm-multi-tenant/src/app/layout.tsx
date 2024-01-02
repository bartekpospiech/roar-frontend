import { Noto_Sans } from 'next/font/google'
import { Providers } from '@roar/ui'

import type { Metadata } from 'next'

import ReactQueryProvider from './react-query-provider'

const notoSans = Noto_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CWM Multi Tenant',
  description: 'Multi Tenant module for CWM',
}

const RootLayout = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <html lang="en">
    <body className={notoSans.className}>
      <Providers>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </Providers>
    </body>
  </html>
)

export default RootLayout
