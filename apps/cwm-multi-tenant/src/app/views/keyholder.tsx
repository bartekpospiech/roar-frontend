import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { KeyholderDetailsTabs } from '@/components'
import { singleKeyholder } from '@/store/keyholder.store'

const KeyHolder = () => {
  const { identifier, firstName, lastName } = useAtomValue(singleKeyholder)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'Key holders', link: 'keyholders' },
          { label: 'Key holder details', link: null },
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
