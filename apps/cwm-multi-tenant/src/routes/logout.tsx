import { exitAuthenticated, logout } from '@roar/api'
import { createFileRoute } from '@tanstack/react-router'

const LogoutPage = () => {
  return <></>
}

export const Route = createFileRoute('/logout')({
  component: LogoutPage,
  beforeLoad: async () => {
    await logout()
    exitAuthenticated()
  },
})
