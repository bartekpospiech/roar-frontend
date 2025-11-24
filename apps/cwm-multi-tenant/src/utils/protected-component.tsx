import { PermissionLevel, Permissions } from '@roar/api'
import { useRouteContext } from '@tanstack/react-router'
import { ReactNode } from 'react'

type ProtectedComponentProps = {
  requiredPermissions: [keyof Permissions, PermissionLevel]
  children: ReactNode
}

export const ProtectedComponent = ({
  children,
  requiredPermissions: [name, requiredLevel],
}: ProtectedComponentProps) => {
  const { hasPermissions } = useRouteContext({
    from: '/_app',
    select: context => context.user,
  })

  return hasPermissions(name, requiredLevel) ? <>{children}</> : null
}
