import { Flex, LanguagePicker, Link, Text } from '@roar/ui'

export const Footer = () => (
  <Flex mt="auto" w={60} justify="space-between" align="center">
    <LanguagePicker />
    <Link href="/">
      <Text fontSize="xl">About</Text>
    </Link>
    <Link href="/">
      <Text fontSize="xl">Settings</Text>
    </Link>
  </Flex>
)
