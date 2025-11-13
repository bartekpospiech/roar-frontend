import { PermissionLevel, Permissions } from '@roar/api'
import { ReactNode } from 'react'

import { useUserIdentity } from '@/hooks'

type ProtectedComponentProps = {
  requiredPermissions: [keyof Permissions, PermissionLevel]
  children: ReactNode
}

export const ProtectedComponent = ({
  children,
  requiredPermissions: [name, requiredLevel],
}: ProtectedComponentProps) => {
  const { hasPermissions } = useUserIdentity()

  return hasPermissions(name, requiredLevel) ? <>{children}</> : null
}
