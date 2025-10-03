import { ErrorAlertIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Icon, Tag, Text } from '@roar/ui'
import { getNotificationDetails } from '@roar/utils'

type NotificationCardProps = {
  code: string
  severity: 'INFO' | 'WARN' | 'ERROR'
  parameters?: {
    [key: string]: string | number | undefined
  }
}

export const NotificationCard = ({ code, severity, parameters }: NotificationCardProps) => {
  const { t } = useTranslation()

  return (
    <Box borderRadius="lg" borderWidth="1px" borderColor="colors.blackAlpha.300" p={6} data-testid="notification-card">
      {severity === 'WARN' ? (
        <Tag variant="subtle" size="md" bg="red.800" border="none" data-testid="notification-badge">
          <Flex alignItems="center" gap={2} color="white">
            <ErrorAlertIcon w={6} h={6} fill="white" />
            <Text fontSize="xs">{t('alert')}</Text>
          </Flex>
        </Tag>
      ) : (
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
          <Icon as={getNotificationDetails(code)?.icon} w={6} h={6} data-testid="notification-icon" />
        </Tag>
      )}

      <Flex direction="column" gap={2}>
        <Heading size="lg" color="black" mt={3}>
          {getNotificationDetails(code)?.title}
        </Heading>
        <Text fontSize="sm" color="blackAlpha.800">
          {getNotificationDetails(code, parameters)?.description}
        </Text>
      </Flex>
    </Box>
  )
}
