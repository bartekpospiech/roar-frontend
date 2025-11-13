import { PermissionLevel, singleKeyQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { KeyDetailsTabs } from '@/components'

const Key = () => {
  const { t } = useTranslation('keys')
  const { uuid } = useParams({
    from: '/_app/keys/$uuid',
  })
  const { data } = useSuspenseQuery(singleKeyQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          {
            label: t('dashboard', { ns: 'translation' }),
            to: '/dashboard',
          },
          {
            label: t('key_list', { ns: 'translation' }),
            to: '/keys',
          },
          {
            label: t('key_information', { ns: 'translation' }),
          },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('key_details')} - {data.marking}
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
    await queryClient.prefetchQuery(singleKeyQuery(uuid))
  },
  component: Key,
})
