import { KeyHolderStatus, NotFoundError, PermissionLevel, singleKeyholderQuery, systemSettingsQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { KeyholderDetailsTabs, NotFoundPage } from '@/components'

const KeyHolder = () => {
  const { uuid } = useParams({ from: '/_app/keyholders/$uuid' })
  const {
    data: { identifier, firstName, surname },
  } = useSuspenseQuery(singleKeyholderQuery(uuid))
  const { t } = useTranslation()

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('home'), to: '/dashboard' },
          { label: t('key_holders'), to: '/keyholders' },
          { label: t('key_holder_details') },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {identifier} - {firstName} {surname}
      </Heading>
      <KeyholderDetailsTabs />
    </Container>
  )
}

export const Route = createFileRoute('/_app/keyholders/$uuid')({
  validateSearch: z.object({ tab: z.string().optional() }),
  beforeLoad: ({ context: { user } }) => {
    if (!user.hasPermissions('EMPLOYEE', PermissionLevel.VIEW)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient }, params: { uuid } }) => {
    try {
      const [{ status }] = await Promise.all([
        queryClient.fetchQuery(singleKeyholderQuery(uuid)),
        queryClient.prefetchQuery(systemSettingsQuery()),
      ])

      if (status === KeyHolderStatus.MARKED_AS_DELETED) {
        throw new NotFoundError()
      }
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw notFound()
      }
    }
  },
  component: KeyHolder,
  notFoundComponent: () => <NotFoundPage insideLayout />,
})
