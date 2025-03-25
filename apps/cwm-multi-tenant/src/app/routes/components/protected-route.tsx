import { Box, Spinner } from '@roar/ui'
import { cookieService } from '@roar/utils'
import { ReactNode, Suspense } from 'react'
import { Navigate } from 'react-router-dom'

type ProtectedRouteProps = {
  component: ReactNode
}

export const ProtectedRoute = ({ component: Component }: ProtectedRouteProps) => {
  const isAuthenticated = cookieService.get('AUTHENTICATED')

  if (!isAuthenticated) {
    return <Navigate to="/" />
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
