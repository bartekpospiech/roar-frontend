import { AdministratorSession, PermissionLevel, Permissions } from '@roar/api'

const getPermissionRank = (level: PermissionLevel) => {
  switch (level) {
    case PermissionLevel.FULL:
      return 3
    case PermissionLevel.VIEW:
      return 2
    case PermissionLevel.LIST:
      return 1
    case PermissionLevel.NONE:
      return 0
  }
}

export const createUserIdentity = () => {
  let session: AdministratorSession | null = null

  const setAdministratorSession = (administratorSession: AdministratorSession) => (session = administratorSession)

  const isAuthenticated = () => session !== null

  const hasPermissions = (name: keyof Permissions, requiredLevel: PermissionLevel) => {
    const level = session?.permissions[name] ?? PermissionLevel.NONE
    return getPermissionRank(level) >= getPermissionRank(requiredLevel)
  }

  const getDisplayName = () => session?.administrator.userAccount.displayName

  return { setAdministratorSession, isAuthenticated, hasPermissions, getDisplayName }
}

export type UserIdentity = ReturnType<typeof createUserIdentity>
