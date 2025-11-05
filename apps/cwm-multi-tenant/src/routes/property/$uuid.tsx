import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading, Spinner } from '@roar/ui'
import { QueryClient } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'

import { PropertyDetailsTabs } from '@/components'
import { queryKeys, useSingleCylinder } from '@/hooks'

const Property = () => {
  const { t } = useTranslation('properties')
  const { uuid } = useParams({
    from: '/property/$uuid',
  })
  const { data } = useSingleCylinder({ uuid: uuid })

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'property list', link: 'properties' },
          { label: 'property information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-details')} - {data.marking}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export const Route = createFileRoute('/property/$uuid')({
  component: Property,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="property-pending" />,
  loader: async ({ context, params }) => {
    const { queryClient } = context as { queryClient: QueryClient }
    const { uuid } = params
    await queryClient.prefetchQuery({ queryKey: [queryKeys.PROPERTY, uuid] })
  },
})
