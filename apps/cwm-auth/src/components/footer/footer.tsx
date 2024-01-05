import { Flex, LanguagePicker, Link } from '@roar/ui'

export const Footer = () => (
  <Flex mt="auto" w={52} justify="space-between">
    <LanguagePicker />
    <Link href="/">About</Link>
    <Link href="/">Settings</Link>
  </Flex>
)
