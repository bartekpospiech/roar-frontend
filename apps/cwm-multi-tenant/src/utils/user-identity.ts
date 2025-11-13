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

export const createUserIdentity = ({ administrator, permissions }: AdministratorSession) => {
  const hasPermissions = (name: keyof Permissions, requiredLevel: PermissionLevel) => {
    const level = permissions[name] ?? PermissionLevel.NONE
    return getPermissionRank(level) >= getPermissionRank(requiredLevel)
  }

  return { hasPermissions, administrator }
}
