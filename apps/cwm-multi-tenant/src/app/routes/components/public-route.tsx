import { Box, Spinner } from '@roar/ui'
import { ReactNode, Suspense } from 'react'

type PublicRouteProps = {
  component: ReactNode
}

export const PublicRoute = ({ component: Component }: PublicRouteProps) => (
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
