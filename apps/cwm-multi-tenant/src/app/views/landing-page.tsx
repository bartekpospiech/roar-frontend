import { useTranslation } from '@roar/locales'
import { Container, Heading } from '@roar/ui'

import { Shortcuts } from '@/components'

const LandingPage = (): JSX.Element => {
  const { t } = useTranslation('translation')
  return (
    <Container py={20} px={4} spacing={0}>
      <Heading size="md" color="primary.default">
        {t('welcome_CWM')}
      </Heading>
      <Shortcuts />
    </Container>
  )
}

export default LandingPage
