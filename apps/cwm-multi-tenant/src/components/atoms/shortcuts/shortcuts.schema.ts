import { PermissionLevel, Permissions } from '@roar/api'
import { CogWheelMenuIcon, KeyholderIcon, KeyIcon, LockIcon, PropertyIcon } from '@roar/icons'
import { FC } from 'react'

import { AppRoute } from '@/utils'

type ShortcutsProps = {
  icon: FC<{ width?: number; height?: number }>
  link: string
  label: string
  id: number | string
  requiredPermissions: [keyof Permissions, PermissionLevel]
  search?: { [key: string]: string | number }
}[]

export const shortcuts: ShortcutsProps = [
  {
    label: 'keys',
    link: AppRoute.KEYS.KEY_LIST,
    id: crypto.randomUUID(),
    icon: KeyIcon,
    requiredPermissions: ['KEY', PermissionLevel.LIST],
  },
  {
    label: 'cylinders',
    link: AppRoute.CYLINDERS.CYLINDER_LIST,
    id: crypto.randomUUID(),
    icon: LockIcon,
    requiredPermissions: ['CYLINDER', PermissionLevel.LIST],
  },
  {
    label: 'properties',
    link: AppRoute.PROPERTIES.PROPERTY_LIST,
    id: crypto.randomUUID(),
    icon: PropertyIcon,
    requiredPermissions: ['VISITOR', PermissionLevel.LIST],
  },
  {
    label: 'system-settings',
    link: AppRoute.SYSTEM_SETTINGS,
    id: crypto.randomUUID(),
    icon: CogWheelMenuIcon,
    requiredPermissions: ['SYSTEM_SETTING', PermissionLevel.LIST],
  },
  {
    label: 'key_holders',
    link: AppRoute.KEYHOLDER_LIST,
    id: crypto.randomUUID(),
    icon: KeyholderIcon,
    requiredPermissions: ['EMPLOYEE', PermissionLevel.LIST],
  },
]
