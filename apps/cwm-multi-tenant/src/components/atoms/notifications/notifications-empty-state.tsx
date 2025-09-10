import { SilentIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Text } from '@roar/ui'

export const NotificationsEmptyState = () => {
  const { t } = useTranslation()

  return (
    <Flex
      direction="column"
      w="392px"
      bg="white"
      alignSelf="stretch"
      flexShrink={0}
      data-testid="notifications-empty-state"
    >
      <Flex px={4} borderBottom="1px solid {colors.blackAlpha.300}" align="center" justify="space-between" h="76px">
        <Heading color="brand.600" size="md">
          {t('dashboard_notifications.title')}
        </Heading>
      </Flex>
      <Box maxW="237px" mx="auto" mt={24} textAlign="center">
        <SilentIcon w="72px" h="96px" />
        <Heading size="lg">{t('dashboard_notifications.empty_heading')}</Heading>
        <Text fontSize="md" color="blackAlpha.800" mt={1}>
          {t('dashboard_notifications.empty_text')}
        </Text>
      </Box>
    </Flex>
  )
}
