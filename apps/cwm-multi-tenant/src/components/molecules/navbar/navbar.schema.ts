import { PermissionLevel } from '@roar/api'
import { SettingsIcon, SystemManagementIcon } from '@roar/icons'

import { AppRoute } from '@/utils'

import { NavbarSchemaProps } from './navbar.enum'

export const navbarSchema: NavbarSchemaProps = [
  // {
  //   name: 'work',
  //   id: crypto.randomUUID(),
  //   icon: ThunderIcon,
  //   paths: [
  //     {
  //       name: 'hand_out_key',
  //       path: '/hand_out',
  //       id: crypto.randomUUID(),
  //       requiredPermissions: requiredPermissions.HAND_OUT,
  //     },
  //     {
  //       name: 'hand_in_key',
  //       path: '/hand_in',
  //       id: crypto.randomUUID(),
  //       requiredPermissions: requiredPermissions.HAND_IN,
  //     },
  //   ],
  // },
  {
    name: 'system_management',
    id: crypto.randomUUID(),
    icon: SystemManagementIcon,
    paths: [
      {
        name: 'keys_and_persons',
        id: crypto.randomUUID(),
        requiredPermissions: ['KEY', PermissionLevel.VIEW],
        subPaths: [
          {
            name: 'keys',
            path: AppRoute.KEYS.KEY_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: ['KEY', PermissionLevel.LIST],
          },
          {
            name: 'key_holders',
            path: AppRoute.KEYHOLDER_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: ['EMPLOYEE', PermissionLevel.LIST],
          },
        ],
      },
      {
        name: 'accesses_and_devices',
        id: crypto.randomUUID(),
        requiredPermissions: ['CYLINDER', PermissionLevel.VIEW],
        subPaths: [
          {
            name: 'cylinders',
            path: AppRoute.CYLINDERS.CYLINDER_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: ['CYLINDER', PermissionLevel.LIST],
          },
          {
            name: 'properties',
            path: AppRoute.PROPERTIES.PROPERTY_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: ['VISITOR', PermissionLevel.LIST],
          },
        ],
      },
    ],
  },
  {
    name: 'settings',
    id: crypto.randomUUID(),
    icon: SettingsIcon,
    paths: [
      {
        name: 'system-settings',
        path: AppRoute.SYSTEM_SETTINGS,
        id: crypto.randomUUID(),
        requiredPermissions: ['SYSTEM_SETTING', PermissionLevel.FULL],
      },
    ],
  },
]
