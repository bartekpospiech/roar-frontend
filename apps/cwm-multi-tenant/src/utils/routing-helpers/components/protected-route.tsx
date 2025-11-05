import { cookieService } from '@roar/utils'
import { Navigate } from '@tanstack/react-router'
import { ReactNode, useMemo } from 'react'

import { useSystemSession } from '@/hooks'

import { NoAccess } from './no-access.js'

type ProtectedRouteProps = {
  children: ReactNode
  requiredPermissions: string[]
}

export const ProtectedRoute = ({ children, requiredPermissions }: ProtectedRouteProps) => {
  const isAuthenticated = cookieService.get('AUTHENTICATED')
  const { permissions } = useSystemSession()

  const hasAccess = useMemo(
    () => requiredPermissions.some(permission => permissions.includes(permission)),
    [permissions, requiredPermissions]
  )

  if (!isAuthenticated) {
    return <Navigate to="/" />
  }

  if (!hasAccess) {
    return <NoAccess />
  }

  return <>{children}</>
}
