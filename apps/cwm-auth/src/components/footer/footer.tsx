import { Flex, LanguagePicker, Link } from '@roar/ui'

export const Footer = () => (
  <Flex mt="auto" w={32} justify="space-between">
    <LanguagePicker />
    <Link href="/">Help</Link>
  </Flex>
)
