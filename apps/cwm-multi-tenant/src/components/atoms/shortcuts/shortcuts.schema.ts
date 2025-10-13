import { CogWheelMenuIcon, KeyIcon, LockIcon, PropertyIcon } from '@roar/icons'
import { FC } from 'react'

import { AppRoute, requiredPermissions } from '@/utils'

type ShortcutsProps = {
  icon: FC<{ width?: number; height?: number }>
  link: string
  label: string
  id: number | string
  requiredPermissions: string[]
  search?: { [key: string]: string | number }
}[]

export const shortcuts: ShortcutsProps = [
  {
    label: 'keys',
    link: AppRoute.KEYS.KEY_LIST,
    id: crypto.randomUUID(),
    icon: KeyIcon,
    requiredPermissions: requiredPermissions.KEY_LIST,
    search: { 'sort-by': 'MARKING', 'sort-order': 'ASC' },
  },
  {
    label: 'cylinders',
    link: AppRoute.CYLINDERS.CYLINDER_LIST,
    id: crypto.randomUUID(),
    icon: LockIcon,
    requiredPermissions: requiredPermissions.CYLINDER_LIST,
  },
  {
    label: 'properties',
    link: AppRoute.PROPERTIES.PROPERTY_LIST,
    id: crypto.randomUUID(),
    icon: PropertyIcon,
    requiredPermissions: requiredPermissions.PROPERTY_LIST,
  },
  {
    label: 'system_settings',
    link: AppRoute.SYSTEM_SETTINGS,
    id: crypto.randomUUID(),
    icon: CogWheelMenuIcon,
    requiredPermissions: requiredPermissions.SYSTEM_SETTING,
  },
]
