import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Icon, Tag } from '@roar/ui'
import { ReactNode } from 'react'

type NotificationCardProps = {
  unread?: boolean
  icon: ReactNode
  title: string
  date: string
  children: ReactNode
}

export const NotificationCard = ({ unread, icon, title, date, children }: NotificationCardProps) => {
  const { t } = useTranslation('translation')

  return (
    <Box
      borderRadius="lg"
      borderWidth="1px"
      borderColor={unread ? '{colors.primary.light}' : '{colors.blackAlpha.300}'}
      p={6}
    >
      <Flex justify="space-between">
        <Tag
          size="sm"
          variant="subtle"
          borderRadius="4px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={0}
          w={6}
          h={6}
        >
          <Icon w="6" h="6">
            {icon}
          </Icon>
        </Tag>
        {unread && (
          <Tag size="sm" variant="subtle" alignSelf="start">
            <Flex align="center" gap="5px">
              <Box bgColor="{colors.primary.light}" w="6px" h="6px" borderRadius="full" />
              {t('dashboard_notifications.new')}
            </Flex>
          </Tag>
        )}
      </Flex>
      <Heading size="lg" color="black" mt={3}>
        {title}
      </Heading>
      <Box color="blackAlpha.700" fontSize="13px" mt={1}>
        {date}
      </Box>
      <Box mt={2} color="blackAlpha.800" fontSize="sm">
        {children}
      </Box>
    </Box>
  )
}
