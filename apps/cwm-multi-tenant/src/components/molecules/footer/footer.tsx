import { useTranslation } from '@roar/locales'
import { Box, Flex, Image, Separator, Text } from '@roar/ui'
import { Link } from 'react-router'

import { basePath } from '@/constants'

import { footerLinksSchema } from './footer.schema'

const APP_VERSION = import.meta.env.VITE_APP_VERSION || 'Unknown Version'

export const Footer = (): React.JSX.Element => {
  const { t } = useTranslation()
  return (
    <Box mt="auto" w="full" h={16} bgColor="white" borderTop="1px" borderTopColor="blackAlpha.200" pl={8}>
      <Flex h="full" align="center">
        <Text color="blackAlpha.700" fontSize="xs">
          © ASSA ABLOY {new Date().getFullYear()}
        </Text>
        <Separator orientation="vertical" mx={4} h={4} bgColor="blackAlpha.700" w="1px" />
        <Text color="blackAlpha.700" fontSize="xs">
          {APP_VERSION}
        </Text>
        <Separator orientation="vertical" mx={4} h={4} bgColor="blackAlpha.700" w="1px" />
        <Flex gap={4}>
          {footerLinksSchema.map(footerLink => (
            <Link key={footerLink.id} to={footerLink.path}>
              <Text color="blackAlpha.700" fontSize="xs">
                {t(footerLink.name)}
              </Text>
            </Link>
          ))}
        </Flex>
        <Box ml="auto" mr={6}>
          <Image src={`/${basePath}/logo_icon.png`} alt="Assa Abloy IKON" />
        </Box>
      </Flex>
    </Box>
  )
}
