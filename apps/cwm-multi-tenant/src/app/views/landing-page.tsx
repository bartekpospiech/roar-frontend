import { Flex, Link, Text } from '@roar/ui'

export const LandingPage = () => {
  return (
    <Flex p={20} direction="column">
      <Text>CWM Multi-Tenant</Text>
      <Link href="/system-settings">
        <Text color="brand.600" fontWeight="semibold">
          System Settings
        </Text>
      </Link>
    </Flex>
  )
}
