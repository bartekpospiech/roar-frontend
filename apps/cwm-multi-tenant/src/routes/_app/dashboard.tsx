import { globalNotificationsQuery, localPDBasicInfoQuery, PermissionLevel } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Container, Flex, Heading } from '@roar/ui'
import { createFileRoute, redirect } from '@tanstack/react-router'

import { Notifications, Shortcuts } from '@/components'

const LandingPage = () => {
  const { t } = useTranslation()

  return (
    <Container py={10} px={4} data-testid="dashboard">
      <Flex h="full" gap="8">
        <Box flexShrink={1}>
          <Heading size="3xl" color="primary.default" mt={10}>
            {t('welcome_CWM')}
          </Heading>
          <Shortcuts />
        </Box>
        <Notifications />
      </Flex>
    </Container>
  )
}
export const Route = createFileRoute('/_app/dashboard')({
  beforeLoad: ({ context: { user } }) => {
    if (
      !(user.hasPermissions('EMPLOYEE', PermissionLevel.VIEW) || user.hasPermissions('VISITOR', PermissionLevel.VIEW))
    ) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient } }) => {
    await Promise.all([
      queryClient.prefetchQuery(globalNotificationsQuery()),
      queryClient.prefetchQuery(localPDBasicInfoQuery()),
    ])
  },
  component: LandingPage,
})
