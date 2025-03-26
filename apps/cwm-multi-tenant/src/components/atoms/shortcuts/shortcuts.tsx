import { useTranslation } from '@roar/locales'
import { Box, Flex, Icon, LinkOverlay, Text } from '@roar/ui'
import { IconButton } from '@roar/ui-v2'

import { ProtectedComponent } from '@/components'

import { shortcuts } from './shortcuts.schema'

export const Shortcuts = () => {
  const { t } = useTranslation()
  return (
    <Box mt={16}>
      <Text fontSize="base" fontWeight="semibold" color="primary.default">
        {t('shortcuts')}
      </Text>
      <Flex direction="row" align="center" gap={6}>
        {shortcuts.map(shortcut => (
          <ProtectedComponent key={shortcut.id} requiredPermissions={shortcut.requiredPermissions}>
            <LinkOverlay href={shortcut.link}>
              <Box mt={4} bg="white" boxShadow="md" borderRadius="2xl" px={10} py={6} w={56} maxW={56}>
                <Flex direction="column" align="center" justify="center">
                  <IconButton
                    variant="plain"
                    rounded="full"
                    bg="{colors.brand.100}"
                    size="md"
                    h={16}
                    w={16}
                    icon={<Icon fill="primary.light" color="transparent" icon={shortcut.icon} />}
                    aria-label={t('key')}
                  />

                  <Text fontSize="md" lineHeight="10" fontWeight="semibold" noOfLines={1}>
                    {t(shortcut.label)}
                  </Text>
                </Flex>
              </Box>
            </LinkOverlay>
          </ProtectedComponent>
        ))}
      </Flex>
    </Box>
  )
}
