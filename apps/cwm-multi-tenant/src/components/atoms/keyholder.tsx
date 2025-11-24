import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { KeyholderDetailsTabs } from '@/components'
import { singleKeyholder } from '@/store/keyholder.store'

const KeyHolder = () => {
  const { identifier, firstName, lastName } = useAtomValue(singleKeyholder)
  const { t } = useTranslation()

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('dashboard'), to: '/dashboard' },
          { label: t('key_holders'), to: '/keyholders' },
          { label: t('key_holder_details') },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {identifier} - {firstName} {lastName}
      </Heading>
      <KeyholderDetailsTabs />
    </Container>
  )
}

export default KeyHolder
