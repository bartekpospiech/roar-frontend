import { PermissionLevel } from '@roar/api'
import { createFileRoute, redirect } from '@tanstack/react-router'

import { PrivacyStatement } from '@/components'

export const Route = createFileRoute('/_app/privacy-statement')({
  beforeLoad: ({ context: { user } }) => {
    if (
      !(user.hasPermissions('EMPLOYEE', PermissionLevel.VIEW) || user.hasPermissions('VISITOR', PermissionLevel.VIEW))
    ) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  component: PrivacyStatement,
})
