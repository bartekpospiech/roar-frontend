import { Divider, Flex, Text } from '@roar/ui'

export const Footer = (): JSX.Element => (
  <Flex mt="auto" gap={4} align="center" data-testid="footer">
    <Text fontSize="sm" color="blackAlpha.700">
      © ASSA ABLOY AB {new Date().getFullYear()}
    </Text>
    <Divider orientation="vertical" borderColor="blackAlpha.700" />
    <Text fontSize="sm" color="blackAlpha.800" fontWeight="700">
      11.3 build 253641
    </Text>
  </Flex>
)
