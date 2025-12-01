import { NotFoundError, PermissionLevel, singleKeyQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { KeyDetailsTabs, NotFoundPage } from '@/components'

const Key = () => {
  const { t } = useTranslation()
  const { uuid } = useParams({
    from: '/_app/keys/$uuid',
  })
  const {
    data: { marking, name },
  } = useSuspenseQuery(singleKeyQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[{ label: t('home'), to: '/dashboard' }, { label: t('keys'), to: '/keys' }, { label: t('key_details') }]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {name ? `${marking} - ${name}` : marking}
      </Heading>
      <KeyDetailsTabs />
    </Container>
  )
}

export const Route = createFileRoute('/_app/keys/$uuid')({
  validateSearch: z.object({ tab: z.string().optional() }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('KEY', PermissionLevel.VIEW)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient }, params: { uuid } }) => {
    try {
      await queryClient.fetchQuery(singleKeyQuery(uuid))
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw notFound()
      }
    }
  },
  component: Key,
  notFoundComponent: () => <NotFoundPage insideLayout />,
})
