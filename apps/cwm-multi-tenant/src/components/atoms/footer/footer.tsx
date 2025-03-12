import { LogoIcon } from '@roar/icons'
import { Divider, Flex, Text } from '@roar/ui'

const APP_VERSION = import.meta.env.VITE_APP_VERSION || 'Unknown Version';

export const AuthorizationFooter = (): JSX.Element => (
  <Flex
    mt="auto"
    gap={4}
    p={4}
    pr={0}
    bgColor="white"
    align="center"
    borderTop="1px"
    borderTopColor="blackAlpha.400"
    data-testid="footer"
  >
    <Text fontSize="sm" color="blackAlpha.700">
      © ASSA ABLOY
    </Text>
    <Divider orientation="vertical" borderColor="blackAlpha.700" />
    <Text fontSize="sm" color="blackAlpha.800" fontWeight="700">
      {APP_VERSION}
    </Text>
    <LogoIcon ml="auto" />
  </Flex>
)
