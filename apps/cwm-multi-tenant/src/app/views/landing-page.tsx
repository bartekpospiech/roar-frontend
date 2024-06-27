import { Flex, Heading } from '@roar/ui'

import { Shortcuts } from '@/components'

const LandingPage = (): JSX.Element => {
  return (
    <Flex p={20} direction="column">
      <Heading size="md">CWM Multi-Tenant</Heading>
      <Shortcuts />
    </Flex>
  )
}

export default LandingPage
