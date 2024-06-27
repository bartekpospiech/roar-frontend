import { useTranslation } from '@roar/locales'
import { Box, Flex, Icon, IconButton, LinkOverlay, Text } from '@roar/ui'

import { shortcuts } from './shortcuts.schema'

export const Shortcuts = () => {
  const { t } = useTranslation()
  return (
    <Box mt={16}>
      <Text fontSize="base" fontWeight="semibold" color="blackAlpha.700">
        {t('shortcuts')}
      </Text>
      <Flex direction="row" align="center" gap={6}>
        {shortcuts.map(shortcut => (
          <LinkOverlay href={shortcut.link} key={shortcut.id}>
            <Box mt={4} bg="white" boxShadow="md" borderRadius="2xl" px={10} py={6} w={56} maxW={56}>
              <Flex direction="column" align="center" justify="center">
                <IconButton
                  variant="round"
                  bg="brand.100"
                  size="md"
                  h={16}
                  w={16}
                  isRound
                  icon={<Icon fill="brand.600" color="brand.500" icon={shortcut.icon} />}
                  aria-label={t('key')}
                />

                <Text fontSize="md" lineHeight="10" noOfLines={1}>
                  {t(shortcut.label)}
                </Text>
              </Flex>
            </Box>
          </LinkOverlay>
        ))}
      </Flex>
    </Box>
  )
}
