import { Breadcrumb, Container, Heading } from '@roar/ui'

import { KeyholderDetailsTabs } from '@/components'

const KeyHolder = () => {
  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'Key holders', link: 'keyholders' },
          { label: 'Key holder details', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        123456 - David Burton
      </Heading>
      <KeyholderDetailsTabs />
    </Container>
  )
}

export default KeyHolder
