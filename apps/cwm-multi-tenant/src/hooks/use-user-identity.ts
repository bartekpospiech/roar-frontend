import { useRouteContext } from '@tanstack/react-router'

export const useUserIdentity = () => {
  const user = useRouteContext({ strict: false, select: context => context.user })

  if (!user) {
    throw new Error(`useUserIdentity() must be used within authenticated context`)
  }

  return user
}
