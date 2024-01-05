import { Box } from '@roar/ui'

import { AuthFooter, AuthForm, AuthTitle } from '@/components'

const Page = (): JSX.Element => (
  <main>
    <Box h="100%" py={32} mx="auto" maxW="md">
      <AuthTitle />
      <AuthForm />
      <AuthFooter />
    </Box>
  </main>
)

export default Page
