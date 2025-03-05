import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, Image, Text } from '@roar/ui'
import { Link } from '@roar/ui'

import { basePath } from '@/constants'

import { footerLinksSchema } from './footer.schema'

export const Footer = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Box mt="auto" w="full" h={16} bgColor="white" borderTop="1px" borderTopColor="blackAlpha.200" pl={8}>
      <Flex h="full" align="center">
        <Text color="blackAlpha.700" fontSize="xs">
          © ASSA ABLOY {new Date().getFullYear()}
        </Text>
        <Divider orientation="vertical" mx={4} h={4} bgColor="blackAlpha.700" w="1px" />
        <Text color="blackAlpha.700" fontSize="xs">
          25.1 build 784212
        </Text>
        <Divider orientation="vertical" mx={4} h={4} bgColor="blackAlpha.700" w="1px" />
        <Flex gap={4}>
          {footerLinksSchema.map(footerLink => (
            <Link key={footerLink.id} href={footerLink.path}>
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
