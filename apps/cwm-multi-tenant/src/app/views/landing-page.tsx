import { useTranslation } from '@roar/locales'
import { Box, Container, Flex, Heading } from '@roar/ui'

import { Notifications, Shortcuts } from '@/components'

const LandingPage = (): JSX.Element => {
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

export default LandingPage
