import { Box, Spinner } from '@roar/ui'
import { cookieService } from '@roar/utils'
import { ReactNode, Suspense, useMemo } from 'react'
import { Navigate } from 'react-router-dom'

import { useSystemSession } from '@/hooks'

import { NoAccess } from './no-access'

type ProtectedRouteProps = {
  component: ReactNode
  requiredPermissions: string[]
}

export const ProtectedRoute = ({ component: Component, requiredPermissions }: ProtectedRouteProps) => {
  const isAuthenticated = cookieService.get('AUTHENTICATED')
  const { permissions, isPending } = useSystemSession()

  const hasAccess = useMemo(
    () => requiredPermissions.some(permission => permissions.includes(permission)),
    [permissions, requiredPermissions]
  )

  if (!isAuthenticated) {
    return <Navigate to="/" />
  }

  if (isPending) {
    return (
      <Box mt={4} ml={4}>
        <Spinner size="xs" />
      </Box>
    )
  }

  if (!hasAccess) {
    return <NoAccess />
  }

  return (
    <Suspense
      fallback={
        <Box mt={4} ml={4}>
          <Spinner size="xs" />
        </Box>
      }
    >
      {Component}
    </Suspense>
  )
}
