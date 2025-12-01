import { NotFoundError, PermissionLevel, singlePropertyQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { NotFoundPage, PropertyDetailsTabs } from '@/components'

const Property = () => {
  const { t } = useTranslation()
  const { uuid } = useParams({
    from: '/_app/properties/$uuid',
  })
  const {
    data: { identifier, name },
  } = useSuspenseQuery(singlePropertyQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('home'), to: '/dashboard' },
          { label: t('properties'), to: '/properties' },
          { label: t('property-details') },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {identifier} - {name}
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
    try {
      await queryClient.fetchQuery(singlePropertyQuery(uuid))
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw notFound()
      }
    }
  },
  component: Property,
  notFoundComponent: () => <NotFoundPage insideLayout />,
})
