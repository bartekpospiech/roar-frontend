import { SilentIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Tag, Text } from '@roar/ui'

import { NotificationCard } from './notification-card'
import { notificationsMock } from './notifications.mock'

export const Notifications = () => {
  const { t } = useTranslation('translation')

  const unreadCount = notificationsMock.reduce((count, { unread }) => (unread ? count + 1 : count), 0)

  return (
    <Flex direction="column" w="392px" bg="white" alignSelf="stretch" flexShrink={0}>
      <Flex px={4} borderBottom="1px solid {colors.blackAlpha.300}" align="center" justify="space-between" h="76px">
        <Heading color="brand.600" size="md">
          {t('dashboard_notifications.title')}
        </Heading>
        {unreadCount > 0 && (
          <Tag
            size="sm"
            borderRadius="full"
            fontWeight="700"
            bgColor="red.800"
            color="white"
            borderColor="red.800"
            boxShadow="md"
          >
            {unreadCount}
          </Tag>
        )}
      </Flex>
      <Box p={4} spaceY={4} h="full" overflow="auto">
        {notificationsMock.length === 0 ? (
          <Box maxW="237px" mx="auto" mt={24} textAlign="center">
            <SilentIcon w="72px" h="96px" />
            <Heading size="lg">{t('dashboard_notifications.empty_heading')}</Heading>
            <Text fontSize="md" color="blackAlpha.800" mt={1}>
              {t('dashboard_notifications.empty_text')}
            </Text>
          </Box>
        ) : (
          notificationsMock.map(({ id, unread, icon, title, date, children }) => (
            <NotificationCard key={id} unread={unread} icon={icon} title={title} date={date}>
              {children}
            </NotificationCard>
          ))
        )}
      </Box>
    </Flex>
  )
}
