import { useTranslation } from '@roar/locales'
import { Box, Flex, Icon, IconButton, LinkOverlay, Text } from '@roar/ui'

import { ProtectedComponent } from '@/components'

import { shortcuts } from './shortcuts.schema'

export const Shortcuts = () => {
  const { t } = useTranslation()
  return (
    <Box mt={16}>
      <Text fontSize="base" fontWeight="semibold" color="primary.default">
        {t('shortcuts')}
      </Text>
      <Flex direction="row" align="center" gap={6} wrap="wrap">
        {shortcuts.map(shortcut => (
          <ProtectedComponent key={shortcut.id} requiredPermissions={shortcut.requiredPermissions}>
            <LinkOverlay href={shortcut.link} search={shortcut.search}>
              <Box mt={4} bg="white" boxShadow="md" borderRadius="2xl" px={10} py={6} w={56} maxW={56}>
                <Flex direction="column" align="center" justify="center">
                  <IconButton
                    variant="plain"
                    rounded="full"
                    bg="{colors.brand.100}"
                    size="md"
                    h={16}
                    w={16}
                    icon={
                      <Icon fill="primary.light" color="transparent" h="8" w="8" ml="-1">
                        <shortcut.icon />
                      </Icon>
                    }
                    aria-label={t(shortcut.label)}
                  />

                  <Text fontSize="md" lineHeight="taller" mt={4} fontWeight="semibold" lineClamp={1}>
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
