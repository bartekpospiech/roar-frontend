import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Spinner } from '@roar/ui'

import { useNotifications } from '@/hooks'

import { NotificationCard } from './notification-card'
import { NotificationsEmptyState } from './notifications-empty-state'

export const Notifications = () => {
  const { t } = useTranslation('translation')

  const { data, isLoading } = useNotifications()

  if (isLoading) {
    return <Spinner size="xs" data-testid="notifications-loading" />
  }

  if (data?.notifications?.length === 0 || !data?.notifications) {
    return <NotificationsEmptyState />
  }

  return (
    <Flex direction="column" w="392px" bg="white" alignSelf="stretch" flexShrink={0}>
      <Flex px={4} borderBottom="1px solid {colors.blackAlpha.300}" align="center" justify="space-between" h="76px">
        <Heading color="brand.600" size="md">
          {t('dashboard_notifications.title')}
        </Heading>
      </Flex>
      <Box p={4} spaceY={4} h="full" overflow="auto">
        {data?.notifications?.map(({ code, severity, parameters }) => (
          <NotificationCard key={crypto.randomUUID()} code={code} severity={severity} parameters={parameters} />
        ))}
      </Box>
    </Flex>
  )
}
