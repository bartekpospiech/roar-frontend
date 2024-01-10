import { Box } from '@roar/ui'

import { AuthFooter, AuthForm, AuthTitle } from '@/components'

const Page = (): JSX.Element => (
  <main>
    <Box pt={[8, 12, 12, 12, 24, 32]} mx="auto" maxW="md">
      <AuthTitle />
      <AuthForm />
      <AuthFooter />
    </Box>
  </main>
)

export default Page
