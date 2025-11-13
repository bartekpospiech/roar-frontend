import { PermissionLevel, singlePropertyQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { PropertyDetailsTabs } from '@/components'

const Property = () => {
  const { t } = useTranslation()
  const { uuid } = useParams({
    from: '/_app/properties/$uuid',
  })
  const { data } = useSuspenseQuery(singlePropertyQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('dashboard'), to: '/dashboard' },
          { label: t('property_list'), to: '/properties' },
          { label: t('property_information') },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-information')} - {data.identifier}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export const Route = createFileRoute('/_app/properties/$uuid')({
  validateSearch: z.object({ tab: z.string().optional() }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('VISITOR', PermissionLevel.VIEW)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient }, params: { uuid } }) => {
    await queryClient.prefetchQuery(singlePropertyQuery(uuid))
  },
  component: Property,
})
