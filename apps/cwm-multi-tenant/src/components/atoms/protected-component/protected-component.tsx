import { ReactNode, useMemo } from 'react'

import { useSystemSession } from '@/hooks'

type ProtectedComponentProps = {
  requiredPermissions: string[]
  children: ReactNode
}

export const ProtectedComponent = ({ requiredPermissions, children }: ProtectedComponentProps) => {
  const { permissions } = useSystemSession()

  const hasAccess = useMemo(
    () => requiredPermissions.some(permission => permissions.includes(permission)),
    [permissions, requiredPermissions]
  )

  return hasAccess ? <>{children}</> : null
}
