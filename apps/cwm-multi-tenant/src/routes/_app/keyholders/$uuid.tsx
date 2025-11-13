import { PermissionLevel, singleKeyholderQuery, systemSettingsQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { KeyholderDetailsTabs } from '@/components'

const KeyHolder = () => {
  const { uuid } = useParams({ from: '/_app/keyholders/$uuid' })
  const { data } = useSuspenseQuery(singleKeyholderQuery(uuid))
  const { t } = useTranslation()

  const { identifier, firstName, lastName } = data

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
    await Promise.all([
      queryClient.prefetchQuery(singleKeyholderQuery(uuid)),
      queryClient.prefetchQuery(systemSettingsQuery()),
    ])
  },
  component: KeyHolder,
})
