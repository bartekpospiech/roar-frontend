import { useTranslation } from '@roar/locales'
import { Heading } from '@roar/ui'
import { Container } from '@roar/ui-v2'

import { Shortcuts } from '@/components'

const LandingPage = (): JSX.Element => {
  const { t } = useTranslation()

  return (
    <Container py={20} px={4}>
      <Heading size="md" color="primary.default">
        {t('welcome_CWM')}
      </Heading>
      <Shortcuts />
    </Container>
  )
}

export default LandingPage
