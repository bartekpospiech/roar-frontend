import { exitAuthenticated, logout, refreshToken } from '@roar/api'
import { createFileRoute } from '@tanstack/react-router'

const LogoutPage = () => <></>

export const Route = createFileRoute('/logout')({
  component: LogoutPage,
  beforeLoad: async () => {
    await logout().catch(async () => {
      await refreshToken()
      await logout()
    })
    exitAuthenticated()
  },
})
