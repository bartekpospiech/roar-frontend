import { Flex, LanguagePicker, Link, Text } from '@roar/ui'

export const Footer = () => (
  <Flex mt="auto" w={60} justify="space-between" align="center" data-testid="footer">
    <LanguagePicker />
    <Link href="/about">
      <Text fontSize="xl">About</Text>
    </Link>
    <Link href="/settings">
      <Text fontSize="xl">Settings</Text>
    </Link>
  </Flex>
)
